# Architecture

- Public internationalization uses synchronous checked-in dictionaries in `src/lib/public-translations` through `I18nProvider`, ensuring immediate offline switching and English fallback without API keys or per-visitor translation calls.
- The guided public enquiry reuses the existing endpoint and stores its validated topic as a stable readable prefix in the message field, keeping the existing goal code as guidance to avoid misclassifying open-ended requests.
- Public navigation occupies a normal-flow sticky header; decorative estate paperwork is isolated and hidden from assistive technology so it cannot be mistaken for an interactive document.
