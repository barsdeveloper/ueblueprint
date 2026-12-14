import { html } from "lit"

export default class SVGIcon {

    static arrayPin = html`
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path fill="currentColor" d="M4 0H0V4H4V0ZM10 0H6V4H10V0ZM16 0H12V4H16V0ZM4 6H0V10H4V6Z" />
            <path class="ueb-pin-tofill" d="M10 6H6V10H10V6Z" fill="black" />
            <path fill="currentColor" d="M16 6H12V10H16V6ZM4 12H0V16H4V12ZM10 12H6V16H10V12ZM16 12H12V16H16V12Z" />
        </svg>
    `

    static branchNode = html`
        <svg viewBox="0 0 16 16" fill="none">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M11 2H6C5.45 2 5 2.45 5 3V13C5 13.55 5.45 14 6 14H11V12H7V4H11V2Z" fill="white" />
            <rect x="1" y="7" width="4" height="2" fill="white" />
            <path fill-rule="evenodd" clip-rule="evenodd" fill="white" d="M11 6L15 3L11 0V6ZM11 16L15 13L11 10V16Z" />
        </svg>
    `

    static breakStruct = html`
        <svg viewBox="0 0 16 16" fill="none">
            <path fill="white" d="M12 14L10 12L11 11L13 13L14 12L14 15L11 15L12 14ZM13 3L11 5L10 4L12 2L11 1L14 1L14 4L13 3ZM7.97 6H3.02C1.91 6 1 6.91 1 8.03V8.47C1 9.59 1.91 10.5 3.02 10.5H7.97C9.09 10.5 10 9.59 10 8.47V8.03C10 6.91 9.09 6 7.97 6Z" />
        </svg>
    `

    static cast = html`
        <svg viewBox="0 0 16 16" fill="none">
            <path fill-rule="evenodd" clip-rule="evenodd" fill="white" d="M12 12L16 7.5L12 3V12ZM0 11L4 7.5L0 4V11Z" />
            <rect opacity="0.5" x="5" y="6" width="1" height="3" fill="white" />
            <rect opacity="0.5" x="7" y="6" width="1" height="3" fill="white" />
            <rect opacity="0.5" x="9" y="6" width="1" height="3" fill="white" />
            <rect x="9" y="6" width="3" height="3" fill="white" />
        </svg>
    `

    static close = html`
        <svg viewBox="0 0 32 32">
            <line x1="2" y1="2" x2="30" y2="30" stroke="currentColor" stroke-width="4" />
            <line x1="30" y1="2" x2="2" y2="30" stroke="currentColor" stroke-width="4" />
        </svg>
    `

    static convert = html`
        <svg viewBox="0 0 32 32">
            <path fill="#3e7fbc" d="M4 0H16V32H4L0 28V4Z" />
            <path fill="#bdd6ef" d="M2 8H14V30H4L2 28Z" />
            <path fill="#bc3e4a" d="M16 0H28L32 4V28L28 32H16Z" />
            <path fill="#efbdc1" d="M18 8H30V27L27 30H18Z" />
        </svg>
    `

    static correct = html`
        <svg viewBox="0 0 32 32">
            <path fill="#2da800" d="M2 16L14 30L30 2L13 22Z" />
        </svg>
    `

    static delegate = html`
        <svg width="11" height="11" viewBox="-2 -2 32 32">
            <rect class="ueb-pin-tofill" fill="black" width="28" height="28" rx="4" stroke="currentColor" stroke-width="5" />
        </svg>
    `

    static doN = html`
        <svg viewBox="0 0 16 16">
            <path fill="white" d="M1 12V8H9V4L16 10L9 16V12H1ZM7 6L6 6L4 2.67V6H3V1H4L6 4.33V1H7V6Z" />
        </svg>
    `

    static doOnce = html`
        <svg viewBox="0 0 16 16">
            <path fill="white" d="M1 12V8H9V4L16 10L9 16V12H1ZM6 6H5L4.99 2.42L4 2.86V1.89L5.89 1H6V6Z" />
            <rect x="4" y="5" width="3" height="1" fill="white" />
        </svg>
    `

    static enum = html`
        <svg viewBox="0 0 16 16" fill="none">
            <path fill="white" d="M9 5V0H2V16H14V5H9ZM3.2 4.4L4.5 4H4.6V7H4V4.7L3.2 4.9V4.4ZM4.7 14.8C4.6 14.9 4.3 15 4 15C3.7 15 3.5 14.9 3.3 14.8C3.1 14.6 3 14.4 3 14.2H3.6C3.6 14.3 3.6 14.4 3.7 14.5C3.8 14.6 3.9 14.6 4 14.6C4.1 14.6 4.2 14.6 4.3 14.5C4.4 14.4 4.4 14.3 4.4 14.2C4.4 13.9 4.2 13.8 3.9 13.8H3.7V13.3H4C4.1 13.3 4.3 13.3 4.3 13.2C4.4 13.1 4.4 13 4.4 12.9C4.4 12.8 4.4 12.7 4.3 12.6C4.2 12.5 4.1 12.5 4 12.5C3.9 12.5 3.8 12.5 3.7 12.6C3.6 12.7 3.6 12.7 3.6 12.8H3C3 12.6 3 12.5 3.1 12.4C3.2 12.3 3.3 12.2 3.4 12.1C3.7 12 3.8 12 4 12C4.3 12 4.6 12.1 4.7 12.2C4.9 12.4 5 12.6 5 12.8C5 12.9 5 13.1 4.9 13.2C4.8 13.3 4.7 13.4 4.6 13.5C4.8 13.6 4.9 13.6 5 13.8C5 13.8 5 14 5 14.1C5 14.4 4.9 14.6 4.7 14.8ZM5.1 11H3.1V10.6L4.1 9.6C4.2 9.5 4.3 9.3 4.4 9.2C4.4 9.1 4.4 9 4.4 8.9C4.4 8.8 4.4 8.7 4.3 8.6C4.2 8.5 4.1 8.5 4 8.5C3.9 8.5 3.8 8.5 3.7 8.6C3.6 8.7 3.6 8.8 3.6 9H3C3 8.8 3 8.7 3.1 8.5C3.2 8.4 3.3 8.2 3.5 8.1C3.7 8 3.8 8 4 8C4.3 8 4.5 8.1 4.7 8.2C4.9 8.4 5 8.6 5 8.8C5 9 5 9.1 4.9 9.3C4.8 9.4 4.7 9.6 4.5 9.8L3.8 10.5H5.1V11ZM12 15H6V14H12V15ZM12 11H6V10H12V11ZM12 7H6V6H12V7ZM9 0H8L14 6V5L9 0Z" />
        </svg>
    `

    static event = html`
        <svg viewBox="0 0 16 16" fill="none">
            <rect x="0.93" y="8" width="10" height="10" rx="0.5" transform="rotate(-45 0.929031 8)" stroke="white" />
            <path fill="white" d="M5 4L8 1V6H3L5 4ZM6 13L3 10L8 10L8 15L6 13ZM4.54 6.83L4.54 11.07L1 7.54L4.54 4L4.54 6.83Z" />
        </svg>
    `

    static execPin = html`
        <svg width="15" height="15" viewBox="-2 0 16 16">
            <path class="ueb-pin-tofill" stroke-width="1.25" stroke="white" fill="none"
                d="M2 1a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h4a2 2 0 0 0 1.52-0.7l4.84-5.65a1 1 0 0 0 0-1.3L7.52 1.7a2 2 0 0 0-1.52-0.7z" />
        </svg>
    `

    static expandIcon = html`
        <svg fill="currentColor" viewBox="4 4 24 24">
            <path d="M16 18.63l7.08-7.08L25 13.46l-9 9-9-9 1.92-1.92z" />
        </svg>
    `

    static flipflop = html`
        <svg  viewBox="0 0 16 16" fill="none">
            <path stroke="white" stroke-width="2" stroke-linecap="round" d="M14 2L10 14M6 2L2 14" />
            <path d="M6 2L10 14" stroke="white" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" />
        </svg>
    `

    static forEachLoop = html`
        <svg viewBox="0 0 16 16" fill="none">
            <path fill-rule="evenodd" clip-rule="evenodd" fill="white" d="M4 2C1.8 2 0 3.8 0 6V9C0 11.2 2 13 4 13H10V11H5C3.2 11 2 9.7 2 8V7C2 5.64 2.77 4.53 4 4.15V2ZM12 4C13.8 4 14 5.3 14 7V8C14 8.8 13.7 9.5 13.3 10L15.2 11.4C15.7 10.7 16 9.9 16 9V6C16 3.8 14.2 2 12 2V4ZM8 16L13 12L8 8V16Z" />
            <rect x="5" y="1" width="1" height="4" fill="white" />
            <rect x="7" y="1" width="1" height="4" fill="white" />
            <rect x="9" y="1" width="1" height="4" fill="white" />
            <rect x="11" y="2" width="1" height="2" fill="white" />
        </svg>
    `

    static functionSymbol = html`
        <svg viewBox="0 0 16 16" fill="none">
            <path
                d="M9.72 6.07C9.88 4.97 10.3 3.91 10.94 3C10.94 3 10.94 3.06 10.94 3.09C10.94 3.37 11.05 3.63 11.24 3.83C11.44 4.02 11.7 4.13 11.98 4.13C12.26 4.13 12.52 4.02 12.72 3.83C12.91 3.63 13.02 3.37 13.02 3.09C13.02 2.9 12.97 2.72 12.87 2.56C12.77 2.4 12.63 2.27 12.46 2.19H12.37C11.87 2.01 11.33 2.01 10.83 2.19C9.21 2.64 8.58 5 8.58 5L8.4 5.12H5.4L5.15 6.12H8.27L7.27 11.42C7.11 12.02 6.79 12.56 6.34 12.98C5.89 13.39 5.33 13.68 4.72 13.79C4.78 13.65 4.81 13.51 4.81 13.36C4.81 13.07 4.7 12.8 4.49 12.6C4.29 12.39 4.02 12.28 3.73 12.28C3.44 12.28 3.17 12.39 2.97 12.6C2.76 12.8 2.65 13.07 2.65 13.36C2.66 13.61 2.76 13.84 2.92 14.02C3.09 14.2 3.31 14.32 3.55 14.36C7.91 15.2 8.55 11.45 8.55 11.45L9.55 7.06H12.55L12.8 6.06H9.64L9.72 6.07Z"
                fill="currentColor"
            />
        </svg>
    `

    static gamepad = html`
        <svg viewBox="0 0 16 16" fill="none">
            <path fill="white" d="m15.21 8.53c-0.66-1.72-1.99-4.9-3.31-4.9c-1.99 0-1.99 1.85-2.78 1.85c-0.4 0-1.85 0-2.38 0c-0.79 0-0.79-1.85-2.65-1.85c-1.32 0-2.65 3.04-3.31 4.9c-1.06 3.31-1.19 4.9 1.19 4.9c2.65 0 2.65-3.04 5.96-3.04c3.31 0 3.44 3.04 5.96 3.04c2.52 0 2.52-1.59 1.32-4.9zm-8.47 0h-1.32v1.32h-1.32v-1.32h-1.32v-1.32h1.32v-1.32h1.32v1.32h1.32v1.32zm4.63 1.59c-1.19 0-2.25-0.93-2.25-2.25c0-1.19 0.93-2.25 2.25-2.25c1.32 0 2.25 0.93 2.25 2.25c0 1.19-1.06 2.25-2.25 2.25zm-0-2.91c-0.4 0-0.66 0.26-0.66 0.66c0 0.4 0.26 0.66 0.66 0.66c0.4 0 0.66-0.26 0.66-0.66c0-0.4-0.26-0.66-0.66-0.66z" />
        </svg>
    `

    static genericPin = html`
        <svg width="16" height="12" viewBox="0 0 42 32">
            <circle class="ueb-pin-tofill" cx="16" cy="16" r="13" fill="black" stroke="currentColor" stroke-width="5" />
            <path fill="currentColor" d="M34 6L34 26L42 16Z" />
        </svg>
    `

    static keyboard = html`
        <svg viewBox="0 -3 16 16">
            <path fill="white" d="M1 10H15c0.27 0 0.52-0.11 0.71-0.29c0.19-0.19 0.29-0.44 0.29-0.71v-8c0-0.27-0.11-0.52-0.29-0.71c-0.19-0.19-0.44-0.29-0.71-0.29H1c-0.27 0-0.52 0.11-0.71 0.29c-0.19 0.19-0.29 0.44-0.29 0.71V9c0 0.27 0.11 0.52 0.29 0.71c0.19 0.19 0.44 0.29 0.71 0.29ZM14 6h-3v-2h3v2ZM13 1h2v2h-2v-2ZM10 1h2v2h-2v-2ZM10 6h-2v-2h2v2ZM7 1h2v2h-2v-2ZM7 6h-2v-2h2v2ZM4 1h2v2h-2v-2ZM4 6h-2v-2h2v2ZM1 1h2v2h-2v-2ZM1 7h2v2h-2v-2M4 7h8v2h-8v-2M13 7h2v2h-2v-2Z" />
        </svg>
    `

    static loop = html`
        <svg viewBox="0 0 20 20">
            <defs>
                <style>
                    .cls-1 {
                        fill: #fff;
                        fill-rule: evenodd;
                    }
                    .cls-2 {
                        fill: none;
                    }
                </style>
            </defs>
            <g id="Layer_2" data-name="Layer 2">
                <g id="Layer_4" data-name="Layer 4">
                    <path class="cls-1" d="M16,2H4A4,4,0,0,0,0,6v4a4.14,4.14,0,0,0,4,4H9v5l8-6L9,7v5H4.5A2.36,2.36,0,0,1,2,9.5v-3A2.36,2.36,0,0,1,4.5,4h11A2.36,2.36,0,0,1,18,6.5V9a3,3,0,0,1-.69,2l1.88,1.41A4,4,0,0,0,20,10V6A4,4,0,0,0,16,2Z" />
                    <rect class="cls-2" width="20" height="20" />
                </g>
            </g>
        </svg>
    `

    static macro = html`
        <svg viewBox="0 0 20 20" fill="none">
            <path d="M8 2.92L10 12.29L14.55 2.61C14.66 2.43 14.82 2.27 15.01 2.17C15.19 2.06 15.4 2 15.62 2H19L18.66 2.89C18.66 2.89 17.17 3.04 17.11 3.63C17.05 4.22 16 15.34 15.93 16.13C15.86 16.92 17.33 17.13 17.33 17.13L17.17 17.99H13.84C13.72 17.98 13.61 17.94 13.51 17.88C13.41 17.83 13.32 17.75 13.25 17.66C13.18 17.56 13.12 17.46 13.09 17.35C13.06 17.23 13.05 17.12 13.07 17L14.43 5.52L10 14.57C9.8 15.03 9.07 15.72 8.63 15.71H7.75L6.05 4.86L3.54 17.39C3.52 17.55 3.44 17.7 3.32 17.81C3.21 17.92 3.05 17.99 2.89 18H1L1.11 17.09C1.11 17.09 2.21 17.09 2.3 16.69C2.39 16.29 5.3 3.76 5.41 3.32C5.52 2.88 4.19 2.81 4.19 2.81L4.46 2H6.62C7.09 2 7.92 2.38 8 2.92Z" fill="white" />
        </svg>
    `

    static mapPin = html`
        <svg viewBox="0 0 16 16" fill="none">
            <path fill="currentColor" d="M4 0H0V4H4V0ZM4 6H0V10H4V6ZM4 12H0V16H4V12Z" />
            <path fill="white" d="M16 0H6V4H16V0ZM16 6H6V10H16V6ZM16 12H6V16H16V12Z" />
        </svg>
    `

    static makeArray = html`
        <svg viewBox="0 0 16 16" fill="none">
            <path fill="white" d="M15 4H13V6H15V4ZM15 7H13V9H15V7ZM15 10H13V12H15V10ZM12 4H10V6H12V4ZM12 7H10V9H12V7ZM12 10H10V12H12V10ZM9 4H7V6H9V4ZM9 7H7V9H9V7ZM9 10H7V12H9V10ZM3 4L1 2L2 1L4 3L5 2L5 5L2 5L3 4ZM4 13L2 15L1 14L3 12L2 11L5 11L5 14L4 13Z" />
        </svg>
    `

    static makeMap = html`
        <svg viewBox="0 0 16 16" fill="none">
            <path fill="white" d="M15 4H10V6H15V4ZM15 7H10V9H15V7ZM15 10H10V12H15V10ZM9 4H7V6H9V4ZM9 7H7V9H9V7ZM9 10H7V12H9V10ZM3 4L1 2L2 1L4 3L5 2L5 5L2 5L3 4ZM4 13L2 15L1 14L3 12L2 11L5 11L5 14L4 13Z" />
        </svg>
    `

    static makeSet = html`
        <svg viewBox="0 0 16 16" fill="none">
            <path fill="white" d="M3 4L1 2L2 1L4 3L5 2L5 5L2 5L3 4ZM4 13L2 15L1 14L3 12L2 11L5 11L5 14L4 13ZM6 8V7.43C6.4 7.37 6.8 7.28 7.18 7.17C7.3 7.12 7.41 7.03 7.48 6.93C7.57 6.81 7.63 6.67 7.65 6.52C7.68 6.31 7.7 6.1 7.69 5.89C7.68 5.54 7.7 5.19 7.77 4.84C7.82 4.66 7.92 4.5 8.08 4.37C8.26 4.23 8.48 4.13 8.72 4.08C9.01 4.02 9.31 4 9.61 4H9.86V4.57C9.66 4.58 9.48 4.64 9.32 4.74C9.17 4.84 9.05 4.98 8.98 5.14C8.92 5.25 8.9 5.37 8.91 5.48C8.91 5.64 8.91 5.95 8.87 6.4C8.86 6.61 8.82 6.82 8.75 7.02C8.69 7.17 8.61 7.31 8.49 7.43C8.33 7.64 8.14 7.83 7.93 8M7.93 8C8.15 8.18 8.34 8.39 8.49 8.61C8.6 8.72 8.69 8.85 8.75 9C8.82 9.2 8.86 9.41 8.87 9.62C8.89 10.07 8.91 10.38 8.91 10.54C8.9 10.66 8.92 10.78 8.98 10.88C9.05 11.04 9.17 11.17 9.33 11.27C9.48 11.37 9.67 11.42 9.86 11.43V12H9.61C9.31 12.01 9.01 11.99 8.71 11.93C8.48 11.88 8.26 11.78 8.07 11.65C7.92 11.52 7.81 11.35 7.77 11.17C7.7 10.83 7.67 10.48 7.68 10.13C7.69 9.91 7.68 9.7 7.65 9.48C7.62 9.33 7.57 9.19 7.47 9.07C7.4 8.97 7.3 8.89 7.18 8.84C6.79 8.72 6.4 8.63 6 8.57V8M13.07 8C12.86 7.83 12.67 7.64 12.51 7.43C12.39 7.31 12.31 7.18 12.25 7.04C12.18 6.83 12.14 6.62 12.13 6.41C12.13 5.96 12.09 5.65 12.09 5.49C12.11 5.37 12.08 5.25 12.02 5.14C11.95 4.98 11.83 4.84 11.68 4.74C11.52 4.64 11.34 4.58 11.14 4.57V4H11.39C11.69 3.99 11.99 4.02 12.29 4.07C12.52 4.12 12.74 4.22 12.93 4.36C13.08 4.48 13.19 4.65 13.23 4.83C13.3 5.18 13.33 5.53 13.32 5.88C13.31 6.09 13.32 6.31 13.35 6.52C13.38 6.67 13.43 6.81 13.53 6.93C13.6 7.03 13.7 7.12 13.82 7.17C14.21 7.28 14.6 7.37 15 7.43V8M15 8V8.57C14.6 8.63 14.2 8.72 13.82 8.84C13.7 8.89 13.59 8.97 13.52 9.07C13.43 9.19 13.37 9.33 13.35 9.48C13.32 9.7 13.3 9.91 13.31 10.13C13.32 10.48 13.3 10.83 13.23 11.17C13.18 11.35 13.07 11.52 12.92 11.65C12.74 11.78 12.52 11.88 12.28 11.93C11.98 11.99 11.68 12.01 11.38 12H11.14V11.43C11.34 11.42 11.52 11.36 11.68 11.26C11.83 11.16 11.95 11.02 12.02 10.86C12.08 10.75 12.1 10.64 12.09 10.52C12.09 10.35 12.11 10.05 12.13 9.6C12.14 9.38 12.18 9.18 12.25 8.97C12.31 8.83 12.4 8.7 12.51 8.58C12.67 8.37 12.86 8.17 13.07 8" />
        </svg>
    `

    static makeStruct = html`
        <svg viewBox="0 0 16 16" fill="none">
            <path fill="white" d="M3 4L1 2L2 1L4 3L5 2L5 5L2 5L3 4ZM4 13L2 15L1 14L3 12L2 11L5 11L5 14L4 13ZM12.97 6H8.03C6.91 6 6 6.91 6 8.03V8.47C6 9.59 6.91 10.5 8.03 10.5H12.97C14.09 10.5 15 9.59 15 8.47V8.03C15 6.91 14.09 6 12.97 6Z" />
        </svg>
    `

    static metasoundFunction = html`
        <svg viewBox="-8 1 14 14" fill="none">
            <path fill="currentColor" d="M7.14 3.32C7.14 3.53 7.07 3.71 6.93 3.85C6.79 3.99 6.61 4.06 6.4 4.06C6.19 4.06 6.01 3.99 5.85 3.85C5.69 3.71 5.61 3.54 5.61 3.31C5.61 3.09 5.7 2.91 5.88 2.77C5.83 2.62 5.75 2.49 5.64 2.4C5.53 2.29 5.39 2.24 5.23 2.24C5.02 2.24 4.86 2.31 4.73 2.46C4.62 2.59 4.53 2.76 4.47 2.96C4.41 3.16 4.37 3.36 4.36 3.58C4.35 3.79 4.34 3.97 4.34 4.12C4.34 4.43 4.35 4.74 4.38 5.05C4.41 5.36 4.44 5.67 4.47 5.98H6.38V6.87H4.62L5.13 11.34C5.15 11.49 5.16 11.64 5.17 11.79C5.19 11.95 5.2 12.1 5.2 12.25C5.2 12.59 5.16 12.92 5.06 13.25C4.97 13.58 4.83 13.87 4.64 14.13C4.46 14.39 4.23 14.59 3.94 14.75C3.66 14.91 3.33 14.99 2.96 14.99C2.69 14.99 2.44 14.95 2.2 14.85C1.97 14.76 1.76 14.63 1.57 14.46C1.39 14.29 1.24 14.09 1.13 13.85C1.02 13.62 0.96 13.38 0.96 13.11C0.96 12.89 1.03 12.72 1.18 12.58C1.32 12.45 1.5 12.38 1.71 12.38C1.8 12.38 1.9 12.39 1.99 12.43C2.09 12.46 2.17 12.52 2.24 12.58C2.32 12.65 2.38 12.72 2.42 12.81C2.46 12.9 2.49 13 2.49 13.1C2.49 13.31 2.41 13.49 2.25 13.65C2.3 13.79 2.38 13.91 2.49 14.01C2.6 14.11 2.73 14.16 2.88 14.16C3.05 14.16 3.2 14.11 3.31 14C3.42 13.89 3.51 13.76 3.58 13.61C3.65 13.46 3.69 13.29 3.71 13.12C3.73 12.95 3.75 12.8 3.75 12.67C3.75 12.42 3.73 12.18 3.7 11.93C3.67 11.68 3.64 11.43 3.6 11.19L3.59 11.18L3.06 6.87H1.61V5.98H2.96C2.93 5.73 2.91 5.49 2.89 5.25C2.87 5.01 2.87 4.76 2.87 4.52C2.87 4.15 2.9 3.78 2.97 3.41C3.05 3.04 3.17 2.71 3.35 2.42C3.52 2.12 3.75 1.87 4.04 1.68C4.33 1.49 4.7 1.4 5.13 1.4C5.4 1.4 5.65 1.45 5.89 1.55C6.14 1.64 6.35 1.78 6.53 1.96C6.72 2.13 6.87 2.33 6.98 2.56C7.09 2.8 7.14 3.05 7.14 3.32Z" />
        </svg>
    `

    static mouse = html`
        <svg viewBox="0 0 16 16" fill="none">
            <path opacity="0.5" fill-rule="evenodd" clip-rule="evenodd" d="M8.86 8.34H14L13.91 6.64H8.86V0H7.14V6.64H2.09L2 8.34H7.14H8.86Z" fill="white" />
            <path fill-rule="evenodd" clip-rule="evenodd" d="M8.86 0C11 0.6 13.4 3.32 13.91 6.64H8.86V0ZM7.14 0C5 0.6 2.6 3.32 2.09 6.64H7.14V0ZM8.86 8.34H7.14H2C2 12.6 3.03 16 8 16C12.97 16 14 12.6 14 8.34H8.86Z" fill="white" />
        </svg>
    `

    static node = html`
        <svg viewBox="0 0 16 16" fill="none">
            <rect width="16" height="15" rx="1" fill="white" fill-opacity="0.5" />
            <rect x="0.5" y="0.5" width="15" height="14" rx="0.5" stroke="white" />
            <rect x="1" width="14" height="5" fill="white" />
        </svg>
    `

    static operationPin = html`
        <svg width="14" height="14" viewBox="0 0 32 32">
            <circle class="ueb-pin-tostroke" cx="16" cy="16" r="14" stroke="currentColor" stroke-width="4" />
            <circle cx="16" cy="16" r="9.5" fill="#817a7a" />
        </svg>
    `

    static pcgStackPin = html`
        <svg width="18" height="22" viewBox="4 0 28 36">
            <path stroke="black" stroke-width="1" fill="rgba(var(--ueb-pin-color-rgb), 0.5)"  d="M25.8,32.2V17.5c0-1.7,1.3-3.1,3-3.1s3,1.3,3,3.1v14.7c0,1.8-1.3,3.2-3,3.2C27,35.5,25.8,34,25.8,32.2z" />
            <path stroke="black" stroke-width="1" fill="rgba(var(--ueb-pin-color-rgb), 0.75)" d="M18.8,30.1V11.8c0-2.4,1.8-4.3,4-4.3s4,1.9,4,4.3v18.4c0,2.4-1.8,4.3-4,4.3C20.5,34.5,18.8,32.5,18.8,30.1z" />
            <path stroke="black" stroke-width="1" fill="currentColor" d="M21.3,6.4v21.3c0,3.2-2.4,5.8-5.5,5.8s-5.5-2.5-5.5-5.8V6.3c0-3.2,2.4-5.8,5.5-5.8C18.8,0.5,21.2,3,21.3,6.4z" />
            <circle class="ueb-pin-tofill ueb-pin-tostroke" stroke="currentColor" stroke-width="1" cx="10.2" cy="9" r="6" />
            <circle class="ueb-pin-tofill ueb-pin-tostroke" stroke="currentColor" stroke-width="1" cx="10.2" cy="17" r="6" />
            <circle class="ueb-pin-tofill ueb-pin-tostroke" stroke="currentColor" stroke-width="1" cx="10.2" cy="25" r="6" />
        </svg>
    `

    static pcgPin = html`
        <svg class="ueb-pin-reflect-output" width="12" height="20" viewBox="8 0 20 36">
            <path stroke="black" stroke-width="1" fill="currentColor" d="M21.2,34.5c-3.1,0-5.5-2.6-5.5-5.8V7.3c0-3.3,2.4-5.8,5.5-5.8s5.5,2.6,5.5,5.8v21.3C26.8,31.9,24.3,34.5,21.2,34.5z" />
            <circle class="ueb-pin-tofill ueb-pin-tostroke" stroke="currentColor" stroke-width="1" cx="15.8" cy="10" r="6" />
            <circle class="ueb-pin-tofill ueb-pin-tostroke" stroke="currentColor" stroke-width="1" cx="15.8" cy="18" r="6" />
            <circle class="ueb-pin-tofill ueb-pin-tostroke" stroke="currentColor" stroke-width="1" cx="15.8" cy="26" r="6" />
        </svg>
    `

    static pcgParamPin = html`
        <svg class="ueb-pin-reflect-output" width="18" height="12" viewBox="8 8 19 21">
            <path class="ueb-pin-tofill" stroke="currentcolor" stroke-width="1" d="M8,18c-2.5,0-4.5-2-4.5-4.5S5.5,9,8,9h20c2.5,0,4.5,2,4.5,4.5S30.5,18,28,18H8z" />
            <path fill="currentColor" d="M31,27.5H13c-0.5,0-1-0.4-1-1v-4c0-0.5,0.4-1,1-1h18c0.5,0,1,0.4,1,1v4C32,27.1,31.6,27.5,31,27.5z" />
        </svg>
    `

    static pcgSpatialPin = html`
        <svg width="14" height="16" viewBox="5 4 28 28">
            <path stroke="#ffffff" stroke-width="1" fill="#808080" d="M20.5,33h-10c-2.8,0-5-2.2-5-5V8c0-2.8,2.2-5,5-5h10c2.8,0,5,2.2,5,5v20C25.5,30.8,23.3,33,20.5,33z" />
            <circle class="ueb-pin-tofill" stroke="#ffffff" stroke-width="1" fill="#202020" cx="23.7" cy="18" r="10" />
        </svg>
    `

    static plusCircle = html`
        <svg viewBox="0 0 16 16" fill="none">
            <path stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" d="M8 10.67V5.33M5.33 8H10.67M8 1.33C4.32 1.33 1.33 4.32 1.33 8C1.33 11.68 4.32 14.67 8 14.67C11.68 14.67 14.67 11.68 14.67 8C14.67 4.32 11.68 1.33 8 1.33Z" />
        </svg>
    `

    static questionMark = html`
        <svg viewBox="0 0 16 16" fill="none">
            <path d="M8 15C9.1 15 10 14.1 10 13C10 11.9 9.1 11 8 11C6.9 11 6 11.9 6 13C6 14.1 6.9 15 8 15Z" fill="white" />
            <path d="M5 4.87C5.15 3.34 6.5 2.26 8 2.26C9.65 2.26 11 3.64 11 5.33C11 7.01 8 7.93 8 9" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
    `

    static referencePin = html`
        <svg width="12" height="12" viewBox="0 0 32 32">
            <polygon class="ueb-pin-tofill" points="4 16 16 4 28 16 16 28" stroke="currentColor" stroke-width="5" />
        </svg>
    `

    static reject = html`
        <svg viewBox="0 0 16 16" fill="none">
            <path stroke="red" stroke-width="2" stroke-miterlimit="10" d="M12.5 3.5L3.5 12.5" />
            <path fill="red" d="M8 2C11.3 2 14 4.7 14 8C14 11.3 11.3 14 8 14C4.7 14 2 11.3 2 8C2 4.7 4.7 2 8 2ZM8 0.5C3.9 0.5 0.5 3.9 0.5 8C0.5 12.1 3.9 15.5 8 15.5C12.1 15.5 15.5 12.1 15.5 8C15.5 3.9 12.1 0.5 8 0.5Z" />
        </svg>
    `

    static setPin = html`
        <svg width="16" height="16" viewBox="2 2 12 12" fill="none">
            <path fill="currentColor" d="M1 8V7C1.62 6.9 2.24 6.74 2.84 6.54C3.03 6.45 3.19 6.31 3.3 6.13C3.44 5.91 3.54 5.67 3.57 5.41C3.62 5.04 3.64 4.67 3.63 4.3C3.61 3.69 3.65 3.07 3.76 2.47C3.83 2.15 3.99 1.86 4.23 1.64C4.52 1.4 4.86 1.23 5.23 1.14C5.69 1.04 6.15 0.99 6.62 1H7V2C6.7 2.02 6.41 2.12 6.17 2.3C5.92 2.47 5.74 2.72 5.63 3C5.54 3.18 5.51 3.39 5.52 3.59C5.52 3.87 5.52 4.41 5.46 5.2C5.45 5.57 5.38 5.94 5.27 6.29C5.19 6.55 5.06 6.79 4.88 7C4.63 7.37 4.33 7.7 4 8M4 8C4.34 8.31 4.63 8.67 4.88 9.06C5.05 9.26 5.18 9.49 5.27 9.74C5.38 10.09 5.45 10.46 5.46 10.83C5.5 11.62 5.52 12.16 5.52 12.45C5.51 12.65 5.54 12.86 5.63 13.04C5.75 13.31 5.94 13.55 6.18 13.72C6.42 13.89 6.7 13.98 7 14V15H6.62C6.15 15.02 5.68 14.98 5.22 14.88C4.85 14.79 4.51 14.62 4.22 14.38C3.99 14.15 3.82 13.87 3.75 13.55C3.64 12.95 3.6 12.33 3.62 11.72C3.63 11.34 3.61 10.96 3.56 10.59C3.53 10.33 3.43 10.09 3.29 9.87C3.18 9.69 3.02 9.55 2.83 9.46C2.23 9.26 1.62 9.1 1 9V8M12 8C11.67 7.7 11.37 7.37 11.12 7C10.95 6.8 10.81 6.56 10.73 6.31C10.62 5.96 10.55 5.59 10.54 5.22C10.54 4.43 10.48 3.89 10.48 3.61C10.5 3.4 10.46 3.19 10.37 3C10.26 2.72 10.08 2.47 9.83 2.3C9.59 2.12 9.3 2.02 9 2V1H9.38C9.85 0.98 10.32 1.02 10.78 1.12C11.15 1.21 11.49 1.38 11.78 1.62C12.02 1.84 12.18 2.13 12.25 2.45C12.36 3.05 12.4 3.67 12.38 4.28C12.37 4.66 12.39 5.04 12.44 5.41C12.47 5.67 12.57 5.91 12.71 6.13C12.82 6.31 12.98 6.45 13.17 6.54C13.77 6.74 14.38 6.89 15 7V8M15 8V9C14.38 9.1 13.76 9.26 13.16 9.46C12.97 9.55 12.81 9.69 12.7 9.87C12.56 10.09 12.46 10.33 12.43 10.59C12.38 10.96 12.36 11.34 12.37 11.72C12.39 12.33 12.35 12.95 12.24 13.55C12.17 13.87 12 14.15 11.77 14.38C11.48 14.62 11.14 14.79 10.77 14.88C10.31 14.98 9.84 15.02 9.37 15H9V14C9.3 13.98 9.59 13.88 9.83 13.7C10.07 13.52 10.26 13.28 10.37 13C10.46 12.82 10.49 12.61 10.48 12.41C10.48 12.12 10.5 11.58 10.54 10.79C10.55 10.42 10.62 10.05 10.73 9.7C10.82 9.45 10.95 9.22 11.12 9.02C11.37 8.64 11.67 8.3 12 8" />
        </svg>
    `

    static select = html`
        <svg viewBox="0 0 16 16" fill="none">
            <rect x="1" y="2" width="6" height="2" fill="white" />
            <rect x="10" y="7" width="3" height="2" fill="white" />
            <path d="M12 5L15 8L12 11V5Z" fill="white" />
            <rect x="1" y="7" width="8" height="2" fill="white" />
            <rect x="5" y="4" width="2" height="9" fill="white" />
            <rect x="1" y="12" width="6" height="2" fill="white" />
        </svg>
    `

    static sequence = html`
        <svg viewBox="0 0 16 16" fill="none">
            <rect x="3" y="2" width="5" height="2" fill="white" />
            <rect y="7" width="8" height="2" fill="white" />
            <rect x="3" y="4" width="2" height="9" fill="white" />
            <rect x="3" y="12" width="5" height="2" fill="white" />
            <rect x="10" y="2" width="6" height="2" fill="white" />
            <rect x="10" y="7" width="4" height="2" fill="white" />
            <rect x="10" y="12" width="2" height="2" fill="white" />
        </svg>
    `

    static sound = html`
        <svg viewBox="0 0 16 16" fill="none">
            <path d="M0 5H3L7 1V15L3 11H0V5Z" fill="white" />
            <path opacity="0.5" fill="white" d="M9 1C13 2.7 15 5.4 15 8C15 10.6 13 13.3 9 15C11.5 12.8 12.7 10.4 12.7 8C12.7 5.6 11.5 3.2 9 1ZM9 5C10.3 5.7 11 6.9 11 8C11 9.1 10.3 10.3 9 11C9.8 10 9.8 6 9 5Z" />
        </svg>
    `

    static spawnActor = html`
        <svg viewBox="0 0 16 16" fill="none">
            <path d="M10.38 12.62L7 11.5L10.38 10.38L11.5 7L12.63 10.38L16 11.5L12.63 12.62L11.5 16L10.38 12.62Z" fill="white" />
            <path opacity="0.5" fill-rule="evenodd" clip-rule="evenodd" fill="white" d="M4 14H2L3 10L0 14V16H10L9 14H4ZM2 6C2 7.1 2.3 8.19 2.88 9.13C3.45 10.07 4.28 10.84 5.26 11.34L9 9L11.5 5L13.78 7.6C13.93 7.08 14 6.54 14 6C14 4.41 13.37 2.88 12.24 1.76C11.12 0.63 9.59 0 8 0C6.41 0 4.88 0.63 3.76 1.76C2.63 2.88 2 4.41 2 6V6Z" />
            <path fill-rule="evenodd" clip-rule="evenodd" d="M8.22 0.81H8C6.62 0.81 5.3 1.36 4.33 2.33C3.35 3.3 2.8 4.62 2.8 6C2.8 7.04 3.11 8.06 3.7 8.92C4.28 9.77 5.11 10.44 6.08 10.82L7.17 10.14C6.17 9.87 5.28 9.27 4.65 8.45C4.02 7.62 3.67 6.61 3.67 5.57C3.67 4.34 4.14 3.16 4.99 2.28C5.84 1.39 6.99 0.86 8.22 0.81V0.81Z" fill="white" />
            <path d="M10.04 5.16C10.7 5.16 11.24 4.62 11.24 3.96C11.24 3.3 10.7 2.76 10.04 2.76C9.38 2.76 8.84 3.3 8.84 3.96C8.84 4.62 9.38 5.16 10.04 5.16Z" fill="white" />
        </svg>
    `

    static staticPin = html`
        <svg width="16" height="12" viewBox="1 0 16 14" fill="none">
            <path class="ueb-pin-tofill" d="M1 7C1 4 3 1 7 1C10 1 14 3 17 6C18 7 18 7 17 8C14 11 10 13 7 13C3 13 1 10 1 7Z" fill="none" stroke="currentColor" stroke-width="2" />
            <path class="ueb-pin-tostroke" d="M9 4V3.5H5V7H9V10.5H5V10" stroke="currentColor" stroke-width="2" />
        </svg>
    `

    static switch = html`
        <svg viewBox="0 0 16 16" fill="none">
            <rect x="3" y="2" width="6" height="2" fill="white" />
            <rect y="7" width="9" height="2" fill="white" />
            <rect x="3" y="4" width="2" height="9" fill="white" />
            <rect x="3" y="12" width="6" height="2" fill="white" />
            <rect x="10" y="2" width="3" height="2" fill="white" />
            <path d="M12 0L15 3L12 6V0Z" fill="white" />
        </svg>
    `

    static timer = html`
        <svg viewBox="0 0 16 16" fill="none">
            <path fill-rule="evenodd" clip-rule="evenodd" fill="white" d="M8 0.5C3.9 0.5 0.5 3.9 0.5 8C0.5 12.1 3.9 15.5 8 15.5C12.1 15.5 15.5 12.1 15.5 8C15.5 3.9 12.1 0.5 8 0.5ZM8 14.1C4.6 14.1 1.9 11.4 1.9 8C1.9 4.6 4.6 1.9 8 1.9C11.4 1.9 14.1 4.6 14.1 8C14.1 11.4 11.4 14.1 8 14.1ZM8.6 3.2H7.4V8.5L10.5 11.5L11.4 10.6L8.6 8V3.2Z" />
        </svg>
    `

    static touchpad = html`
        <svg viewBox="0 0 16 16" fill="none">
            <path  fill="white" fill-rule="evenodd" clip-rule="evenodd" d="M13 0H3C2.4 0 2 0.4 2 1V15C2 15.6 2.4 16 3 16H13C13.6 16 14 15.6 14 15V1C14 0.4 13.6 0 13 0ZM8 15.5C7.2 15.5 6.5 14.8 6.5 14C6.5 13.2 7.2 12.5 8 12.5C8.8 12.5 9.5 13.2 9.5 14C9.5 14.8 8.8 15.5 8 15.5ZM13 12H3V1H13V12Z" />
            <path opacity="0.5" d="M13 1H3V12H13V1Z" fill="white" />
        </svg>
    `
}
