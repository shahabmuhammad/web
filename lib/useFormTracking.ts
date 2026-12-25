import { useCallback, useEffect, useRef, type RefObject } from 'react';
import { track } from './analytics';

// Reports how far people get in a form. Field names only: values never leave the page here.
const REQUIRED = ['name', 'email', 'service', 'budget', 'message'];
const FIELDS = ['name', 'email', 'tools', 'service', 'budget', 'message', 'nda'];

export function useFormTracking(form: RefObject<HTMLFormElement | null>, formName: string) {
  const seen = useRef({ opened: 0, started: false, done: false, left: false, last: '', filled: new Set<string>(), completed: new Set<string>() });

  const progress = useCallback(() => {
    const s = seen.current;
    const filled = FIELDS.filter((field) => s.filled.has(field));
    return {
      form: formName, fields_filled: filled, fields_filled_count: filled.length,
      required_missing: REQUIRED.filter((field) => !s.filled.has(field)),
      all_required_filled: REQUIRED.every((field) => s.filled.has(field)),
      last_field: s.last || null, seconds: Math.round((Date.now() - s.opened) / 1000),
    };
  }, [formName]);

  useEffect(() => {
    const element = form.current;
    if (!element) return;
    const s = seen.current;
    s.opened = Date.now();
    track('form_viewed', { form: formName });

    const fieldOf = (event: Event) => {
      const field = event.target as HTMLInputElement;
      return FIELDS.includes(field.name) ? field : null;
    };
    const onInput = (event: Event) => {
      const field = fieldOf(event);
      if (!field) return;
      s.last = field.name;
      if (field.type === 'checkbox' ? field.checked : field.value.trim()) s.filled.add(field.name);
      else s.filled.delete(field.name);
      if (!s.started) { s.started = true; track('form_started', { form: formName, first_field: field.name }); }
    };
    // "change" fires when someone leaves a field they edited, or picks an option.
    const onChange = (event: Event) => {
      onInput(event);
      const field = fieldOf(event);
      if (!field || !s.filled.has(field.name) || s.completed.has(field.name)) return;
      s.completed.add(field.name);
      track('field_completed', { form: formName, field: field.name, order: s.completed.size });
    };
    // The browser blocks a submit and marks each empty or wrong field "invalid", one event per field.
    let invalid: string[] = [];
    const onInvalid = (event: Event) => {
      const field = fieldOf(event);
      if (!field) return;
      if (!invalid.length) setTimeout(() => {
        track('form_error', { ...progress(), reason: 'blocked_by_validation', fields: invalid });
        invalid = [];
      }, 0);
      invalid.push(field.name);
    };
    const leave = () => {
      if (!s.started || s.done || s.left) return;
      s.left = true;
      track('form_abandoned', progress(), true);
    };
    element.addEventListener('input', onInput);
    element.addEventListener('change', onChange);
    element.addEventListener('invalid', onInvalid, true);
    window.addEventListener('pagehide', leave);
    return () => {
      element.removeEventListener('input', onInput);
      element.removeEventListener('change', onChange);
      element.removeEventListener('invalid', onInvalid, true);
      window.removeEventListener('pagehide', leave);
      leave();
    };
  }, [form, formName, progress]);

  return {
    submitted: () => { seen.current.done = true; track('form_submitted', progress()); },
    failed: (reason: string, fields: string[] = []) => track('form_error', { ...progress(), reason, fields }),
  };
}
