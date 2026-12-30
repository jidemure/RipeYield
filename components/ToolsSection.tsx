'use client';

import React from 'react';
import { Reveal } from './Reveal';

interface ToolItem {
  name: string;
  role: string;
  svg: React.ReactNode;
}

/* Third-party tool logos intentionally preserved in their original brand colors */
const TOOL_ITEMS: ToolItem[] = [
  {
    name: 'Framer',
    role: 'Design and build',
    svg: (
      <svg
        role="img"
        aria-label="Framer"
        viewBox="0 0 256 384"
        preserveAspectRatio="xMinYMid meet"
        width="36"
        height="36"
        className="block overflow-visible text-[var(--text-primary)] origin-left transition-transform duration-[350ms] ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.08]"
      >
        <path fill="currentColor" d="M0 0h256v128H128zm0 128h128l128 128H128v128L0 256z" />
      </svg>
    ),
  },
  {
    name: 'Figma',
    role: 'Wireframes',
    svg: (
      <svg
        role="img"
        aria-label="Figma"
        viewBox="0 0 256 384"
        preserveAspectRatio="xMinYMid meet"
        width="36"
        height="36"
        className="block overflow-visible origin-left transition-transform duration-[350ms] ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.08]"
      >
        <path fill="#0acf83" d="M64 384c35.328 0 64-28.672 64-64v-64H64c-35.328 0-64 28.672-64 64s28.672 64 64 64" />
        <path fill="#a259ff" d="M0 192c0-35.328 28.672-64 64-64h64v128H64c-35.328 0-64-28.672-64-64" />
        <path fill="#f24e1e" d="M0 64C0 28.672 28.672 0 64 0h64v128H64C28.672 128 0 99.328 0 64" />
        <path fill="#ff7262" d="M128 0h64c35.328 0 64 28.672 64 64s-28.672 64-64 64h-64z" />
        <path fill="#1abcfe" d="M256 192c0 35.328-28.672 64-64 64s-64-28.672-64-64s28.672-64 64-64s64 28.672 64 64" />
      </svg>
    ),
  },
  {
    name: 'Notion',
    role: 'Project hub',
    svg: (
      <svg
        role="img"
        aria-label="Notion"
        viewBox="0 0 256 268"
        preserveAspectRatio="xMinYMid meet"
        width="36"
        height="36"
        className="block overflow-visible origin-left transition-transform duration-[350ms] ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.08] dark:invert"
      >
        <path
          fill="#fff"
          d="M16.092 11.538L164.09.608c18.179-1.56 22.85-.508 34.28 7.801l47.243 33.282C253.406 47.414 256 48.975 256 55.207v182.527c0 11.439-4.155 18.205-18.696 19.24L65.44 267.378c-10.913.517-16.11-1.043-21.825-8.327L8.826 213.814C2.586 205.487 0 199.254 0 191.97V29.726c0-9.352 4.155-17.153 16.092-18.188"
        />
        <path
          fill="#161616"
          d="M164.09.608L16.092 11.538C4.155 12.573 0 20.374 0 29.726v162.245c0 7.284 2.585 13.516 8.826 21.843l34.789 45.237c5.715 7.284 10.912 8.844 21.825 8.327l171.864-10.404c14.532-1.035 18.696-7.801 18.696-19.24V55.207c0-5.911-2.336-7.614-9.21-12.66l-1.185-.856L198.37 8.409C186.94.1 182.27-.952 164.09.608M69.327 52.22c-14.033.945-17.216 1.159-25.186-5.323L23.876 30.778c-2.06-2.086-1.026-4.69 4.163-5.207l142.274-10.395c11.947-1.043 18.17 3.12 22.842 6.758l24.401 17.68c1.043.525 3.638 3.637.517 3.637L71.146 52.095zm-16.36 183.954V81.222c0-6.767 2.077-9.887 8.3-10.413L230.02 60.93c5.724-.517 8.31 3.12 8.31 9.879v153.917c0 6.767-1.044 12.49-10.387 13.008l-161.487 9.361c-9.343.517-13.489-2.594-13.489-10.921M212.377 89.53c1.034 4.681 0 9.362-4.681 9.897l-7.783 1.542v114.404c-6.758 3.637-12.981 5.715-18.18 5.715c-8.308 0-10.386-2.604-16.609-10.396l-50.898-80.079v77.476l16.1 3.646s0 9.362-12.989 9.362l-35.814 2.077c-1.043-2.086 0-7.284 3.63-8.318l9.351-2.595V109.823l-12.98-1.052c-1.044-4.68 1.55-11.439 8.826-11.965l38.426-2.585l52.958 81.113v-71.76l-13.498-1.552c-1.043-5.733 3.111-9.896 8.3-10.404z"
        />
      </svg>
    ),
  },
  {
    name: 'Slack',
    role: 'Quick updates',
    svg: (
      <svg
        role="img"
        aria-label="Slack"
        viewBox="0 0 256 256"
        preserveAspectRatio="xMinYMid meet"
        width="36"
        height="36"
        className="block overflow-visible origin-left transition-transform duration-[350ms] ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.08]"
      >
        <path fill="#e01e5a" d="M53.841 161.32c0 14.832-11.987 26.82-26.819 26.82S.203 176.152.203 161.32c0-14.831 11.987-26.818 26.82-26.818H53.84zm13.41 0c0-14.831 11.987-26.818 26.819-26.818s26.819 11.987 26.819 26.819v67.047c0 14.832-11.987 26.82-26.82 26.82c-14.83 0-26.818-11.988-26.818-26.82z" />
        <path fill="#36c5f0" d="M94.07 53.638c-14.832 0-26.82-11.987-26.82-26.819S79.239 0 94.07 0s26.819 11.987 26.819 26.819v26.82zm0 13.613c14.832 0 26.819 11.987 26.819 26.819s-11.987 26.819-26.82 26.819H26.82C11.987 120.889 0 108.902 0 94.069c0-14.83 11.987-26.818 26.819-26.818z" />
        <path fill="#2eb67d" d="M201.55 94.07c0-14.832 11.987-26.82 26.818-26.82s26.82 11.988 26.82 26.82s-11.988 26.819-26.82 26.819H201.55zm-13.41 0c0 14.832-11.988 26.819-26.82 26.819c-14.831 0-26.818-11.987-26.818-26.82V26.82C134.502 11.987 146.489 0 161.32 0s26.819 11.987 26.819 26.819z" />
        <path fill="#ecb22e" d="M161.32 201.55c14.832 0 26.82 11.987 26.82 26.818s-11.988 26.82-26.82 26.82c-14.831 0-26.818-11.988-26.818-26.82V201.55zm0-13.41c-14.831 0-26.818-11.988-26.818-26.82c0-14.831 11.987-26.818 26.819-26.818h67.25c14.832 0 26.82 11.987 26.82 26.819s-11.988 26.819-26.82 26.819z" />
      </svg>
    ),
  },
  {
    name: 'Google Analytics',
    role: 'Traffic tracking',
    svg: (
      <svg
        role="img"
        aria-label="Google Analytics"
        viewBox="0 0 256 284"
        preserveAspectRatio="xMinYMid meet"
        width="36"
        height="36"
        className="block overflow-visible origin-left transition-transform duration-[350ms] ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.08]"
      >
        <path fill="#f9ab00" d="M256.003 247.933a35.224 35.224 0 0 1-39.376 35.161c-18.044-2.67-31.266-18.371-30.826-36.606V36.845C185.365 18.591 198.62 2.881 216.687.24a35.22 35.22 0 0 1 39.316 35.16z" />
        <path fill="#e37400" d="M35.101 213.193c19.386 0 35.101 15.716 35.101 35.101c0 19.386-15.715 35.101-35.101 35.101S0 267.68 0 248.295s15.715-35.102 35.101-35.102m92.358-106.387c-19.477 1.068-34.59 17.406-34.137 36.908v94.285c0 25.588 11.259 41.122 27.755 44.433a35.16 35.16 0 0 0 42.146-34.56V142.089a35.22 35.22 0 0 0-35.764-35.282" />
      </svg>
    ),
  },
  {
    name: 'Search Console',
    role: 'Local rankings',
    svg: (
      <svg
        role="img"
        aria-label="Search Console"
        viewBox="4.48 4.17 31.35 31.35"
        preserveAspectRatio="xMinYMid meet"
        width="36"
        height="36"
        className="block overflow-visible origin-left transition-transform duration-[350ms] ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.08]"
      >
        <path d="M11.081 30.527l-4.72 4.721a.933.933 0 0 1-1.317 0l-.292-.292a.933.933 0 0 1 0-1.316l4.72-4.721a.933.933 0 0 1 1.318 0l.291.291a.933.933 0 0 1 0 1.317z" fill="#FBBC04" />
        <path d="M23.75 32.5h6.042a6.04 6.04 0 0 0 6.041-6.042v-16.25a6.04 6.04 0 0 0-6.041-6.041 6.04 6.04 0 0 0-6.042 6.041V32.5z" fill="#4285F4" />
        <path d="M13.75 32.5a6.04 6.04 0 0 0 6.042-6.042 6.04 6.04 0 0 0-6.042-6.041 6.04 6.04 0 0 0-6.042 6.041A6.04 6.04 0 0 0 13.75 32.5z" fill="#FBBC04" />
        <path d="M27.97 32.5h-5.887a6.04 6.04 0 0 1-6.041-6.042v-7.916a6.04 6.04 0 0 1 6.041-6.042 6.04 6.04 0 0 1 6.042 6.042v13.804a.154.154 0 0 1-.154.154z" fill="#34A853" />
        <path d="M28.125 32.346V18.542a6.042 6.042 0 0 0-4.375-5.807V32.5h4.22a.154.154 0 0 0 .155-.154z" fill="#1967D2" />
        <path d="M19.792 26.575a6.04 6.04 0 0 0-3.75-5.59v5.59c0 1.72.72 3.273 1.875 4.373a6.024 6.024 0 0 0 1.875-4.373z" fill="#EA4335" />
      </svg>
    ),
  },
  {
    name: 'Stripe',
    role: 'Payments',
    svg: (
      <svg
        role="img"
        aria-label="Stripe"
        viewBox="0 0 512 512"
        preserveAspectRatio="xMinYMid meet"
        width="36"
        height="36"
        className="block overflow-visible origin-left transition-transform duration-[350ms] ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.08]"
      >
        <g clipPath="url(#ryStripeClip)">
          <rect width="512" height="512" fill="#533AFD" />
          <path fillRule="evenodd" clipRule="evenodd" d="M120 392L392 334.317V120L120 178.357V392Z" fill="white" />
        </g>
        <defs>
          <clipPath id="ryStripeClip">
            <rect width="512" height="512" rx="64" fill="white" />
          </clipPath>
        </defs>
      </svg>
    ),
  },
  {
    name: 'HubSpot',
    role: 'Leads and CRM',
    svg: (
      <svg
        role="img"
        aria-label="HubSpot"
        viewBox="333.78 0 132.22 147.004"
        preserveAspectRatio="xMinYMid meet"
        width="36"
        height="36"
        className="block overflow-visible origin-left transition-transform duration-[350ms] ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.08]"
      >
        <path
          fill="#FF4800"
          d="M461.278 69.831c-3.256-5.602-7.836-10.093-13.562-13.474c-4.279-2.491-8.716-4.072-13.716-4.751v-17.8c5-2.123 8.103-6.822 8.103-12.304c0-7.472-5.992-13.527-13.458-13.527c-7.472 0-13.569 6.055-13.569 13.527c0 5.482 2.924 10.181 7.924 12.304v17.808c-4 .578-8.148 1.825-11.936 3.741c-7.737-5.876-33.107-25.153-47.948-36.412c.352-1.269.623-2.577.623-3.957c0-8.276-6.702-14.984-14.981-14.984S333.78 6.71 333.78 14.986s6.706 14.985 14.985 14.985c2.824 0 5.436-.826 7.69-2.184l3.132 2.376l43.036 31.008c-2.275 2.089-4.394 4.465-6.089 7.131C393.099 73.737 391 79.717 391 86.24v1.361c0 4.579.87 8.902 2.352 12.963c1.305 3.546 3.213 6.77 5.576 9.685l-14.283 14.318a11.5 11.5 0 0 0-12.166 2.668a11.5 11.5 0 0 0-3.388 8.19c.001 3.093 1.206 6 3.394 8.187a11.5 11.5 0 0 0 8.188 3.394a11.5 11.5 0 0 0 8.191-3.394a11.5 11.5 0 0 0 3.39-8.187c0-1.197-.185-2.365-.533-3.475l14.763-14.765c2.024 1.398 4.21 2.575 6.56 3.59c4.635 2.004 9.751 3.225 15.35 3.225h1.026c6.19 0 12.029-1.454 17.518-4.428c5.784-3.143 10.311-7.441 13.731-12.928c3.438-5.502 5.331-11.581 5.331-18.269v-.334c0-6.579-1.523-12.649-4.722-18.21m-18.038 30.973c-4.007 4.453-8.613 7.196-13.82 7.196h-.858c-2.974 0-5.883-.822-8.731-2.317c-3.21-1.646-5.65-3.994-7.647-6.967c-2.064-2.918-3.184-6.104-3.184-9.482v-1.026c0-3.321.637-6.47 2.243-9.444c1.717-3.251 4.036-5.779 7.12-7.789c3.028-1.996 6.262-2.975 9.864-2.975h.335c3.266 0 6.358.644 9.276 2.137c2.973 1.592 5.402 3.767 7.285 6.628c1.829 2.862 2.917 5.949 3.267 9.312c.055.699.083 1.415.083 2.099c0 4.564-1.744 8.791-5.233 12.628"
        />
      </svg>
    ),
  },
  {
    name: 'Mailchimp',
    role: 'Email follow-up',
    svg: (
      <svg
        role="img"
        aria-label="Mailchimp"
        viewBox="0 0 32 32"
        preserveAspectRatio="xMinYMid meet"
        width="36"
        height="36"
        className="block overflow-visible origin-left transition-transform duration-[350ms] ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.08]"
      >
        <rect width="32" height="32" rx="7" fill="#FFE01B" />
        <path
          transform="translate(5 5.2) scale(0.9)"
          fill="#241C15"
          d="M11.267 0C6.791-.015-1.82 10.246 1.397 12.964l.79.669a3.88 3.88 0 0 0-.22 1.792c.084.84.518 1.644 1.22 2.266.666.59 1.542.964 2.392.964 1.406 3.24 4.62 5.228 8.386 5.34 4.04.12 7.433-1.776 8.854-5.182.093-.24.488-1.316.488-2.267 0-.956-.54-1.352-.885-1.352-.01-.037-.078-.286-.172-.586-.093-.3-.19-.51-.19-.51.375-.563.382-1.065.332-1.35-.053-.353-.2-.653-.496-.964-.296-.311-.902-.63-1.753-.868l-.446-.124c-.002-.019-.024-1.053-.043-1.497-.014-.32-.042-.822-.197-1.315-.186-.668-.508-1.253-.911-1.627 1.112-1.152 1.806-2.422 1.804-3.511-.003-2.095-2.576-2.729-5.746-1.416l-.672.285A678.22 678.22 0 0 0 12.7.504C12.304.159 11.817.002 11.267 0z"
        />
      </svg>
    ),
  },
  {
    name: 'Shopify',
    role: 'Online stores',
    svg: (
      <svg
        role="img"
        aria-label="Shopify"
        viewBox="0 0 256 292"
        preserveAspectRatio="xMinYMid meet"
        width="36"
        height="36"
        className="block overflow-visible origin-left transition-transform duration-[350ms] ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.08]"
      >
        <path fill="#95bf46" d="M223.774 57.34c-.201-1.46-1.48-2.268-2.537-2.357a19614 19614 0 0 0-23.383-1.743s-15.507-15.395-17.209-17.099c-1.703-1.703-5.029-1.185-6.32-.805c-.19.056-3.388 1.043-8.678 2.68c-5.18-14.906-14.322-28.604-30.405-28.604c-.444 0-.901.018-1.358.044C129.31 3.407 123.644.779 118.75.779c-37.465 0-55.364 46.835-60.976 70.635c-14.558 4.511-24.9 7.718-26.221 8.133c-8.126 2.549-8.383 2.805-9.45 10.462C21.3 95.806.038 260.235.038 260.235l165.678 31.042l89.77-19.42S223.973 58.8 223.775 57.34" />
        <path fill="#5e8e3e" d="M221.237 54.983a19614 19614 0 0 0-23.383-1.743s-15.507-15.395-17.209-17.099c-.637-.634-1.496-.959-2.394-1.099l-12.527 256.233l89.762-19.418S223.972 58.8 223.774 57.34c-.201-1.46-1.48-2.268-2.537-2.357" />
        <path fill="#fff" d="m135.242 104.585l-11.069 32.926s-9.698-5.176-21.586-5.176c-17.428 0-18.305 10.937-18.305 13.693c0 15.038 39.2 20.8 39.2 56.024c0 27.713-17.577 45.558-41.277 45.558c-28.44 0-42.984-17.7-42.984-17.7l7.615-25.16s14.95 12.835 27.565 12.835c8.243 0 11.596-6.49 11.596-11.232c0-19.616-32.16-20.491-32.16-52.724c0-27.129 19.472-53.382 58.778-53.382c15.145 0 22.627 4.338 22.627 4.338" />
      </svg>
    ),
  },
  {
    name: 'Loom',
    role: 'Handover videos',
    svg: (
      <svg
        role="img"
        aria-label="Loom"
        viewBox="0 0 75 75"
        preserveAspectRatio="xMinYMid meet"
        width="36"
        height="36"
        className="block overflow-visible origin-left transition-transform duration-[350ms] ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.08]"
      >
        <path d="M0 18.75C0 8.39466 8.39466 0 18.75 0H56.25C66.6053 0 75 8.39466 75 18.75V56.25C75 66.6053 66.6053 75 56.25 75H18.75C8.39466 75 0 66.6053 0 56.25V18.75Z" fill="#1868DB" />
        <path d="M59.4729 35.8821H46.8511L57.7822 29.571L55.3817 25.412L44.4506 31.723L50.7602 20.7928L46.6012 18.3909L40.2915 29.3211V16.7002H35.4902V29.3223L29.1781 18.3909L25.0204 20.7916L31.3312 31.7218L20.4001 25.412L17.9995 29.5698L28.9306 35.8809H16.3088V40.6824H28.9294L17.9995 46.9934L20.4001 51.1525L31.33 44.8426L25.0192 55.7728L29.1781 58.1735L35.489 47.2422V59.8643H40.2904V47.2434L46.6 58.1735L50.7589 55.7728L44.4481 44.8415L55.3792 51.1525L57.7799 46.9934L46.85 40.6835H59.4704V35.8821H59.4729ZM37.8909 44.8124C34.2705 44.8124 31.3361 41.878 31.3361 38.2575C31.3361 34.637 34.2705 31.7025 37.8909 31.7025C41.5112 31.7025 44.4456 34.637 44.4456 38.2575C44.4456 41.878 41.5112 44.8124 37.8909 44.8124Z" fill="white" />
      </svg>
    ),
  },
  {
    name: 'Calendly',
    role: 'Booking calls',
    svg: (
      <svg
        role="img"
        aria-label="Calendly"
        viewBox="0 0 32 32"
        preserveAspectRatio="xMinYMid meet"
        width="36"
        height="36"
        className="block overflow-visible origin-left transition-transform duration-[350ms] ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.08]"
      >
        <defs>
          <linearGradient id="ryCalendlyGrad" x1="16" y1="0" x2="16" y2="32" gradientUnits="userSpaceOnUse">
            <stop stopColor="#6AB0FF" />
            <stop offset="1" stopColor="#4793EB" />
          </linearGradient>
        </defs>
        <path d="M32 16C32 28.0702 26.5636 32 16 32C5.43644 32 0 28.0498 0 16C0 3.95022 5.43644 0 16 0C26.5636 0 32 3.95022 32 16Z" fill="url(#ryCalendlyGrad)" />
        <path d="M16.0001 28.5778C7.69694 28.5778 3.42236 25.4879 3.42236 16.0003C3.42236 6.51276 7.69614 3.42227 16.0001 3.42227C24.3041 3.42227 28.5779 6.51178 28.5779 16.0003C28.5779 25.4889 24.3037 28.5778 16.0001 28.5778ZM22.8505 9.18619C18.4643 4.79916 11.8407 4.31036 8.05747 8.09347C4.27392 11.877 4.76316 18.5004 9.14974 22.8865C13.5364 27.2736 20.1593 27.7619 23.9425 23.9787C27.726 20.1952 27.2371 13.5722 22.8506 9.1861L22.8505 9.18619Z" fill="#ffffff" />
      </svg>
    ),
  },
];

export function ToolsLogoStrip() {
  const firstRow = TOOL_ITEMS.slice(0, 6);
  const secondRow = TOOL_ITEMS.slice(6);

  const renderToolItem = (tool: ToolItem) => (
    <li
      key={tool.name}
      className="group inline-flex items-center gap-2.5 opacity-90 transition-opacity hover:opacity-100"
    >
      <span className="inline-flex h-[28px] w-[28px] shrink-0 items-center justify-center [&>svg]:h-[26px] [&>svg]:w-[26px]">
        {tool.svg}
      </span>
      <span className="text-[15px] font-medium leading-none text-[var(--text-secondary)] whitespace-nowrap">
        {tool.name}
      </span>
    </li>
  );

  return (
    <Reveal delayMs={80} className="w-full">
      <div className="flex w-full flex-col items-center gap-6 border-t border-[var(--border-hairline)] pt-8 text-center">
        <p className="m-0 text-center text-[15.5px] leading-[1.5] text-[var(--text-secondary)] sm:text-[16px] min-[960px]:whitespace-nowrap">
          Everything runs in your own accounts using familiar software, so nothing is ever locked
          to Ripeyield.
        </p>

        {/* Desktop: two balanced centered rows (6 + 6) */}
        <div
          aria-label="Tools that run in your own accounts"
          className="hidden w-full flex-col items-center gap-y-5 min-[810px]:flex"
        >
          <ul className="m-0 flex flex-wrap items-center justify-center min-[810px]:gap-x-6 min-[1100px]:gap-x-9 gap-y-4 p-0 list-none">
            {firstRow.map(renderToolItem)}
          </ul>
          <ul className="m-0 flex flex-wrap items-center justify-center min-[810px]:gap-x-6 min-[1100px]:gap-x-9 gap-y-4 p-0 list-none">
            {secondRow.map(renderToolItem)}
          </ul>
        </div>

        {/* Mobile: natural centered wrap */}
        <ul
          aria-label="Tools that run in your own accounts"
          className="m-0 flex flex-wrap items-center justify-center gap-x-6 gap-y-4 p-0 list-none min-[810px]:hidden"
        >
          {TOOL_ITEMS.map(renderToolItem)}
        </ul>
      </div>
    </Reveal>
  );
}

