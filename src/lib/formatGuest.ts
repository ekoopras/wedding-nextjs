// src/lib/formatGuest.ts
export function formatGuestParam(rawValue: string | null): string | undefined {
    if (!rawValue) return undefined;
  
    const cleaned = rawValue
      .replace(/-/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  
    if (!cleaned) return undefined;
  
    return cleaned
      .split(" ")
      .map((word) =>
        word.length > 0 ? word.charAt(0).toUpperCase() + word.slice(1) : ""
      )
      .join(" ");
  }