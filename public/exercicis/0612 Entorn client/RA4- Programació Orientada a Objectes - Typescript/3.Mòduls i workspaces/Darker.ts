export const backgroundDark = "#000000";
export const textDark = "#FFFFFF";
export const backgroundLight = "#FFFFFF";
export const textLight = "#000000";

export function ToggleTheme(element: HTMLElement): void {
    if (element.style.backgroundColor === backgroundDark) {
        element.style.backgroundColor = backgroundLight;
        element.style.color = textLight;
    } else {
        element.style.backgroundColor = backgroundDark;
        element.style.color = textDark;
    }
}