import { Github, type SVGProps } from 'lucide-react';

export const ReactIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="-10.5 -9.45 21 18.9" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <circle cx="0" cy="0" r="2" fill="currentColor"></circle>
    <g stroke="currentColor" strokeWidth="1" fill="none">
      <ellipse rx="10" ry="4.5"></ellipse>
      <ellipse rx="10" ry="4.5" transform="rotate(60)"></ellipse>
      <ellipse rx="10" ry="4.5" transform="rotate(120)"></ellipse>
    </g>
  </svg>
);

export const NextjsIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path fillRule="evenodd" clipRule="evenodd" d="M64 128C99.3462 128 128 99.3462 128 64C128 28.6538 99.3462 0 64 0C28.6538 0 0 28.6538 0 64C0 99.3462 28.6538 128 64 128ZM38.281 37.129C38.281 35.334 39.73 33.885 41.525 33.885H61.033C62.828 33.885 64.277 35.334 64.277 37.129V89.378C64.277 91.173 65.726 92.622 67.521 92.622C69.316 92.622 70.765 91.173 70.765 89.378V48.718C70.765 43.133 75.293 38.605 80.878 38.605C86.463 38.605 90.991 43.133 90.991 48.718V90.871C90.991 92.666 89.542 94.115 87.747 94.115C85.952 94.115 84.503 92.666 84.503 90.871V66.082H81.259V90.871C81.259 94.461 78.22 97.354 74.503 97.354C70.786 97.354 67.747 94.461 67.747 90.871V37.129C67.747 33.539 64.708 30.646 61.033 30.646H41.525C37.935 30.646 35.042 33.539 35.042 37.129V90.871C35.042 92.666 33.593 94.115 31.798 94.115C30.003 94.115 28.554 92.666 28.554 90.871V37.129H38.281Z" fill="currentColor"/>
  </svg>
);

export const TailwindIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg fill="none" viewBox="0 0 54 33" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M27 0c-7.2 0-13.2 5.4-14.1 12.6-4.8 2.1-8.4 6.9-8.4 12.6 0 7.5 6.3 13.5 13.8 13.5 4.8 0 9.3-2.7 11.7-6.9 2.4 4.2 6.9 6.9 11.7 6.9 7.5 0 13.8-6 13.8-13.5 0-5.7-3.6-10.5-8.4-12.6C40.2 5.4 34.2 0 27 0zM13.5 24.3c-4.5 0-8.1-3.6-8.1-8.1s3.6-8.1 8.1-8.1c.9 0 1.8.3 2.7.6v15c-1.2.3-2.1.6-2.7.6zm27-8.1c0 4.5-3.6 8.1-8.1 8.1-.6 0-1.5-.3-2.7-.6v-15c.9-.3 1.8-.6 2.7-.6 4.5 0 8.1 3.6 8.1 8.1z" fill="currentColor"></path>
  </svg>
);

export const TypescriptIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M0 0H128V128H0V0Z" fill="#007ACC" />
    <path d="M28.1718 29.8282H87.1668V41.0503H62.2965V98.1718H51.0744V41.0503H28.1718V29.8282Z" fill="white" />
    <path d="M84.2255 77.1067C89.5663 77.1067 94.136 78.4357 97.9345 81.0936C101.733 83.7515 103.632 87.4258 103.632 92.1165C103.632 95.8899 102.592 98.9806 100.513 101.389C98.5323 103.698 95.7333 105.324 92.1165 106.268V106.367C96.3262 107.112 99.4269 108.794 101.408 111.417C103.487 113.941 104.526 117.066 104.526 120.805C104.526 125.842 102.949 129.896 99.8001 132.966C96.6509 136.036 92.3412 137.571 86.8719 137.571H28V29.9999H91.5694V40.9208H40.6749V77.1067H84.2255ZM78.0709 97.2778C80.7288 97.2778 82.8839 96.623 84.5361 95.3134C86.1884 94.0038 87.0145 92.2967 87.0145 90.192C87.0145 88.0874 86.1884 86.3803 84.5361 85.0707C82.8839 83.7611 80.7288 83.1063 78.0709 83.1063H40.6749V97.2778H78.0709ZM81.2227 121.699C84.0799 121.699 86.3442 120.954 88.0156 119.464C89.7853 117.875 90.67 115.794 90.67 113.22C90.67 110.646 89.7853 108.565 88.0156 106.976C86.3442 105.288 84.0799 104.444 81.2227 104.444H40.6749V121.699H81.2227Z" fill="black" transform="translate(0, -20)"/>
  </svg>
);

export const JavascriptIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M0 0H128V128H0V0Z" fill="#F7DF1E"/>
      <path d="M60.3695 98.1718H49.1474V41.0503H26.2448V29.8282H85.2398V41.0503H60.3695V98.1718Z" fill="black"/>
    </svg>
);

export const NodejsIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path fill="#68a063" d="M256 128c0 53.02-33.473 98.43-79.982 116.32l-64.01-110.86L48.02 244.32C1.503 226.43 0 181.02 0 128 0 57.47 57.47 0 128 0s128 57.47 128 128Z"/>
    <path fill="#303030" d="m112.008 133.46 64.01 110.86L112.008 26.54l-64.01 110.86L112.008 244.32Z" transform="translate(16)"/>
  </svg>
);

export const FirebaseIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path fill="#FFCA28" d="M11.13,42.48,5.06,36.41l15.9-28.8,6.07,6.07Z"/>
    <path fill="#FFA000" d="M38.83,30.34l-11-19.78,6.07-6.07,11,19.78Z"/>
    <path fill="#F57C00" d="M5.06,36.41l2.09,19.53,24.81-24.81-15.9-28.8Z"/>
    <path fill="#FFC107" d="M27,45.8l-0.16,0.22L42.74,61.94l2.09-19.53-17.83-17.83Z"/>
    <path fill="#039BE5" d="m38.83,30.34-11-19.78-22.71,0,11,19.78,22.71,0"/>
  </svg>
);

export const GitIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path fill="#F05033" d="M63.33,29.9,34.1.77a2.6,2.6,0,0,0-3.6,0L.77,29.9a2.53,2.53,0,0,0,0,3.6L18.49,51.2,12.3,45.07,6.84,39.69,32.3,14.35,57.17,39.22l-6.19,6.19-6.47,6.47L63.26,33.5a2.53,2.53,0,0,0,.07-3.6Z"/>
        <path fill="#F05033" d="M25.75,54.43V26.2l9.09,9.09Zm0,0"/>
        <circle fill="#F05033" cx="25.75" cy="58.21" r="5.79"/>
        <circle fill="#F05033" cx="25.75" cy="22.25" r="5.79"/>
        <circle fill="#F05033" cx="46.54" cy="51.52" r="5.79"/>
    </svg>
);

export const GithubIcon = (props: SVGProps<SVGSVGElement>) => (
    <Github {...props} />
);

export const N8nIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1.04 15.65v-4.52H8.57V8.8h2.39V7.35l4.58.01v1.44h-2.2v4.33h2.17v4.32h-4.57z" />
    </svg>
);

export const PromptingIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <polyline points="4 7 4 4 7 4" />
        <line x1="9" y1="15" x2="15" y2="15" />
        <line x1="9" y1="9" x2="15" y2="9" />
        <path d="M20 17l-4-4 4-4" />
        <path d="M4 17l4-4-4-4" />
    </svg>
);

export const AiPlatformsIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18" />
        <line x1="7" y1="7" x2="7.01" y2="7" />
        <line x1="12" y1="7" x2="12.01" y2="7" />
        <line x1="17" y1="7" x2="17.01" y2="7" />
        <line x1="7" y1="12" x2="7.01" y2="12" />
        <line x1="12" y1="12" x2="12.01" y2="12" />
        <line x1="17" y1="12" x2="17.01" y2="12" />
        <line x1="7" y1="17" x2="7.01" y2="17" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
        <line x1="17" y1="17" x2="17.01" y2="17" />
    </svg>
);

export const GeminiIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1.93 14.83l-3.9-3.9a.996.996 0 0 1 0-1.41l3.9-3.9a.996.996 0 1 1 1.41 1.41L9 11.59l2.48 2.48a.996.996 0 1 1-1.41 1.41zm5.86-7.07l-3.9 3.9a.996.996 0 0 0 0 1.41l3.9 3.9a.996.996 0 1 0 1.41-1.41L15 13.41l2.48-2.48a.996.996 0 0 0-1.41-1.41z" />
    </svg>
);

export const ChatGptIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.23 13.79c-.39.39-1.02.39-1.41 0L12 12.41l-2.82 2.82c-.39.39-1.02.39-1.41 0-.39-.39-.39-1.02 0-1.41L10.59 11 7.77 8.18c-.39-.39-.39-1.02 0-1.41.39-.39 1.02-.39 1.41 0L12 9.59l2.82-2.82c.39-.39 1.02-.39 1.41 0 .39.39.39 1.02 0 1.41L13.41 11l2.82 2.82c.39.39.39 1.03 0 1.42z" />
    </svg>
);

export const ClaudeIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-2-9h4v2h-4v-2zm0 4h4v2h-4v-2z" />
    </svg>
);

export const GrokIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-4-4h8v-2H8v2zm0-4h8v-2H8v2zm0-4h8V8H8v2z" />
    </svg>
);

export const PerplexityIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2V7zm0 8h2v2h-2v-2z" />
    </svg>
);
