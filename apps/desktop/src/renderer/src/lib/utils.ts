/**
 * `cn` joins class names; of two Tailwind classes that set the same thing, the later one wins.
 * shadcn/ui's own components import it from the `cn` package; this path is for components from
 * other registries, which import it from `@/lib/utils` (components.json).
 */
export { cn } from 'cn';
