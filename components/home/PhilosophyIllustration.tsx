export default function PhilosophyIllustration({ className = '' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1200 700"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="phil-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FAF5EE" />
          <stop offset="100%" stopColor="#EDE4D4" />
        </linearGradient>

        <radialGradient id="phil-orange" cx="35%" cy="30%" r="68%">
          <stop offset="0%" stopColor="#FFCF6A" />
          <stop offset="45%" stopColor="#F47E17" />
          <stop offset="100%" stopColor="#BF530A" />
        </radialGradient>

        <radialGradient id="phil-orange-in" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF4C0" />
          <stop offset="40%" stopColor="#FFCC50" />
          <stop offset="100%" stopColor="#F08010" />
        </radialGradient>

        <radialGradient id="phil-mango" cx="32%" cy="26%" r="74%">
          <stop offset="0%" stopColor="#FFE566" />
          <stop offset="38%" stopColor="#FFAD2F" />
          <stop offset="72%" stopColor="#F07518" />
          <stop offset="100%" stopColor="#C84808" />
        </radialGradient>

        <radialGradient id="phil-berry" cx="35%" cy="22%" r="78%">
          <stop offset="0%" stopColor="#FF8A8A" />
          <stop offset="42%" stopColor="#E01A1A" />
          <stop offset="100%" stopColor="#A00808" />
        </radialGradient>

        <linearGradient id="phil-juice" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#CC7208" stopOpacity="0.92" />
          <stop offset="20%" stopColor="#F49A22" stopOpacity="0.80" />
          <stop offset="45%" stopColor="#FFBF50" stopOpacity="0.85" />
          <stop offset="75%" stopColor="#F49A22" stopOpacity="0.78" />
          <stop offset="100%" stopColor="#C86A08" stopOpacity="0.92" />
        </linearGradient>

        <filter id="phil-shadow" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="7" />
          <feOffset dx="0" dy="9" result="offsetblur" />
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.18" />
          </feComponentTransfer>
          <feMerge>
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <radialGradient id="phil-light" cx="264" cy="84" r="744" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="white" stopOpacity="0.28" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Marble background */}
      <rect width="1200" height="700" fill="url(#phil-bg)" />

      {/* Marble veining */}
      <path d="M0 120 Q200 100 450 130 Q700 160 950 115 Q1100 95 1200 130" stroke="#D9CEBC" strokeWidth="1.2" fill="none" opacity="0.55" />
      <path d="M0 290 Q280 268 560 295 Q840 322 1200 275" stroke="#D9CEBC" strokeWidth="0.9" fill="none" opacity="0.42" />
      <path d="M0 460 Q350 438 680 465 Q960 490 1200 450" stroke="#D9CEBC" strokeWidth="1.0" fill="none" opacity="0.38" />
      <path d="M120 0 Q140 180 112 380 Q90 530 118 700" stroke="#D9CEBC" strokeWidth="0.8" fill="none" opacity="0.32" />
      <path d="M1040 0 Q1065 160 1048 380 Q1030 540 1055 700" stroke="#D9CEBC" strokeWidth="0.9" fill="none" opacity="0.35" />

      {/* Warm floor tone */}
      <rect x="0" y="520" width="1200" height="180" fill="rgba(200,185,162,0.10)" />

      {/* ── BOTTLE ── */}
      <ellipse cx="600" cy="528" rx="55" ry="14" fill="rgba(0,0,0,0.14)" />
      {/* Juice fill */}
      <path
        d="M573 128 H627 V146 H620 V212 C620 232 645 232 645 248 V498 Q645 520 600 520 Q555 520 555 498 V248 C555 232 580 232 580 212 V146 H573 Z"
        fill="url(#phil-juice)"
      />
      {/* Glass edge */}
      <path
        d="M573 128 H627 V146 H620 V212 C620 232 645 232 645 248 V498 Q645 520 600 520 Q555 520 555 498 V248 C555 232 580 232 580 212 V146 H573 Z"
        fill="none"
        stroke="rgba(255,255,255,0.40)"
        strokeWidth="2"
      />
      {/* Glass highlights */}
      <rect x="560" y="256" width="14" height="228" rx="7" fill="rgba(255,255,255,0.34)" />
      <rect x="578" y="260" width="5" height="195" rx="2.5" fill="rgba(255,255,255,0.15)" />
      <rect x="624" y="260" width="5" height="210" rx="2.5" fill="rgba(255,255,255,0.11)" />
      <rect x="582" y="155" width="9" height="50" rx="4.5" fill="rgba(255,255,255,0.28)" />
      {/* Label panel */}
      <rect x="560" y="290" width="80" height="108" rx="3" fill="rgba(255,255,255,0.09)" stroke="rgba(255,255,255,0.18)" strokeWidth="0.8" />
      <line x1="574" y1="322" x2="626" y2="322" stroke="rgba(255,255,255,0.38)" strokeWidth="1.6" />
      <line x1="578" y1="336" x2="622" y2="336" stroke="rgba(255,255,255,0.26)" strokeWidth="1.0" />
      <line x1="582" y1="350" x2="618" y2="350" stroke="rgba(255,255,255,0.20)" strokeWidth="1.0" />
      {/* Cap */}
      <rect x="570" y="128" width="60" height="22" rx="4" fill="#1B3D10" />
      <rect x="572" y="130" width="56" height="8" rx="2" fill="rgba(255,255,255,0.07)" />
      <rect x="574" y="130" width="16" height="8" rx="2" fill="rgba(255,255,255,0.10)" />

      {/* ── ORANGE 1 — large, back-left ── */}
      <ellipse cx="316" cy="508" rx="63" ry="16" fill="rgba(0,0,0,0.13)" />
      <circle cx="316" cy="440" r="70" fill="url(#phil-orange)" filter="url(#phil-shadow)" />
      <ellipse cx="293" cy="418" rx="22" ry="18" fill="rgba(255,255,255,0.22)" transform="rotate(-14 293 418)" />
      <circle cx="335" cy="428" r="2.2" fill="rgba(150,65,8,0.30)" />
      <circle cx="318" cy="450" r="2.0" fill="rgba(150,65,8,0.26)" />
      <circle cx="342" cy="455" r="1.8" fill="rgba(150,65,8,0.24)" />
      <circle cx="300" cy="440" r="1.8" fill="rgba(150,65,8,0.22)" />
      <circle cx="328" cy="464" r="1.9" fill="rgba(150,65,8,0.23)" />
      <circle cx="322" cy="443" r="6.5" fill="rgba(145,60,8,0.36)" />
      <circle cx="322" cy="443" r="3.5" fill="rgba(110,45,5,0.44)" />
      <path d="M316 370 Q313 353 318 343 Q326 352 316 370" fill="#3A6B22" />
      <path d="M316 370 Q302 355 299 343 Q312 344 316 370" fill="#4A8028" opacity="0.88" />
      <path d="M316 370 Q330 353 335 343 Q325 346 316 370" fill="#3A6B22" opacity="0.82" />

      {/* ── ORANGE 2 — medium, front-left ── */}
      <ellipse cx="438" cy="520" rx="50" ry="13" fill="rgba(0,0,0,0.12)" />
      <circle cx="438" cy="468" r="54" fill="url(#phil-orange)" filter="url(#phil-shadow)" />
      <ellipse cx="418" cy="448" rx="18" ry="14" fill="rgba(255,255,255,0.21)" transform="rotate(-12 418 448)" />
      <circle cx="452" cy="460" r="1.9" fill="rgba(150,65,8,0.27)" />
      <circle cx="438" cy="475" r="1.7" fill="rgba(150,65,8,0.24)" />
      <circle cx="452" cy="478" r="1.6" fill="rgba(150,65,8,0.22)" />
      <circle cx="443" cy="468" r="5.5" fill="rgba(145,60,8,0.34)" />
      <circle cx="443" cy="468" r="3" fill="rgba(110,45,5,0.42)" />
      <path d="M438 414 Q435 401 440 392 Q447 400 438 414" fill="#3A6B22" />
      <path d="M438 414 Q428 402 425 393 Q436 392 438 414" fill="#4A8028" opacity="0.85" />

      {/* ── CUT ORANGE HALF — face up ── */}
      <ellipse cx="238" cy="534" rx="50" ry="26" fill="rgba(0,0,0,0.11)" />
      <ellipse cx="238" cy="530" rx="50" ry="25" fill="#D97210" filter="url(#phil-shadow)" />
      <ellipse cx="238" cy="530" rx="42" ry="20" fill="url(#phil-orange-in)" />
      <line x1="238" y1="510" x2="238" y2="550" stroke="rgba(170,80,12,0.50)" strokeWidth="1.4" />
      <line x1="218" y1="515" x2="258" y2="545" stroke="rgba(170,80,12,0.40)" strokeWidth="1.2" />
      <line x1="258" y1="515" x2="218" y2="545" stroke="rgba(170,80,12,0.40)" strokeWidth="1.2" />
      <line x1="198" y1="530" x2="278" y2="530" stroke="rgba(170,80,12,0.38)" strokeWidth="1.2" />
      <circle cx="238" cy="530" r="5" fill="rgba(210,110,15,0.55)" />
      <ellipse cx="238" cy="530" rx="50" ry="25" fill="none" stroke="#C06010" strokeWidth="2.8" />

      {/* ── MANGO 1 — large, right ── */}
      <ellipse cx="822" cy="506" rx="78" ry="16" fill="rgba(0,0,0,0.12)" />
      <ellipse cx="818" cy="452" rx="92" ry="70" fill="url(#phil-mango)" filter="url(#phil-shadow)" transform="rotate(-20 818 452)" />
      <ellipse cx="793" cy="428" rx="28" ry="20" fill="rgba(255,255,255,0.22)" transform="rotate(-20 793 428)" />
      <ellipse cx="854" cy="440" rx="38" ry="28" fill="rgba(165,28,8,0.18)" transform="rotate(-20 854 440)" />
      <path d="M800 385 Q796 367 804 357 Q815 367 800 385" fill="#3A6B22" transform="rotate(-20 800 385)" />
      <path d="M800 385 Q784 370 782 358 Q796 358 800 385" fill="#4A8028" opacity="0.88" transform="rotate(-20 800 385)" />
      <path d="M800 385 Q817 368 823 358 Q810 360 800 385" fill="#3A6B22" opacity="0.82" transform="rotate(-20 800 385)" />

      {/* ── MANGO 2 — smaller, back-right ── */}
      <ellipse cx="942" cy="513" rx="60" ry="13" fill="rgba(0,0,0,0.11)" />
      <ellipse cx="940" cy="465" rx="72" ry="54" fill="url(#phil-mango)" filter="url(#phil-shadow)" transform="rotate(14 940 465)" />
      <ellipse cx="918" cy="445" rx="22" ry="16" fill="rgba(255,255,255,0.20)" transform="rotate(14 918 445)" />
      <ellipse cx="963" cy="458" rx="27" ry="20" fill="rgba(165,28,8,0.16)" transform="rotate(14 963 458)" />
      <path d="M924 416 Q920 402 927 393 Q936 402 924 416" fill="#3A6B22" transform="rotate(14 924 416)" />
      <path d="M924 416 Q910 404 908 394 Q920 394 924 416" fill="#4A8028" opacity="0.85" transform="rotate(14 924 416)" />

      {/* ── STRAWBERRY 1 — large ── */}
      <ellipse cx="528" cy="574" rx="30" ry="9" fill="rgba(0,0,0,0.14)" />
      <path d="M528 582 C508 567 503 546 506 533 C509 521 520 516 528 516 C536 516 547 521 550 533 C553 546 548 567 528 582 Z" fill="url(#phil-berry)" filter="url(#phil-shadow)" />
      <ellipse cx="517" cy="530" rx="8" ry="6" fill="rgba(255,255,255,0.24)" transform="rotate(-20 517 530)" />
      <ellipse cx="521" cy="534" rx="2" ry="2.4" fill="rgba(255,232,70,0.92)" transform="rotate(-12 521 534)" />
      <ellipse cx="535" cy="531" rx="2" ry="2.4" fill="rgba(255,232,70,0.92)" transform="rotate(8 535 531)" />
      <ellipse cx="527" cy="547" rx="2" ry="2.4" fill="rgba(255,232,70,0.92)" />
      <ellipse cx="540" cy="545" rx="2" ry="2.4" fill="rgba(255,232,70,0.92)" transform="rotate(5 540 545)" />
      <ellipse cx="518" cy="551" rx="2" ry="2.4" fill="rgba(255,232,70,0.92)" transform="rotate(-8 518 551)" />
      <ellipse cx="531" cy="561" rx="2" ry="2.4" fill="rgba(255,232,70,0.92)" />
      <path d="M528 516 Q522 502 524 494 Q531 499 528 516" fill="#2C7A30" />
      <path d="M528 516 Q536 500 542 494 Q545 503 528 516" fill="#388E3C" />
      <path d="M528 516 Q517 504 513 496 Q522 494 528 516" fill="#2C7A30" />
      <path d="M528 516 Q540 502 546 497 Q547 506 528 516" fill="#43A047" />

      {/* ── STRAWBERRY 2 ── */}
      <ellipse cx="638" cy="580" rx="26" ry="8" fill="rgba(0,0,0,0.13)" />
      <path d="M638 588 C620 575 615 555 618 543 C621 532 631 528 638 528 C645 528 655 532 658 543 C661 555 656 575 638 588 Z" fill="url(#phil-berry)" filter="url(#phil-shadow)" />
      <ellipse cx="628" cy="542" rx="7" ry="5.5" fill="rgba(255,255,255,0.23)" transform="rotate(-18 628 542)" />
      <ellipse cx="631" cy="543" rx="1.9" ry="2.3" fill="rgba(255,232,70,0.92)" transform="rotate(-10 631 543)" />
      <ellipse cx="644" cy="540" rx="1.9" ry="2.3" fill="rgba(255,232,70,0.92)" transform="rotate(8 644 540)" />
      <ellipse cx="636" cy="554" rx="1.9" ry="2.3" fill="rgba(255,232,70,0.92)" />
      <ellipse cx="648" cy="553" rx="1.9" ry="2.3" fill="rgba(255,232,70,0.92)" />
      <ellipse cx="628" cy="561" rx="1.9" ry="2.3" fill="rgba(255,232,70,0.92)" transform="rotate(-6 628 561)" />
      <ellipse cx="639" cy="569" rx="1.9" ry="2.3" fill="rgba(255,232,70,0.92)" />
      <path d="M638 528 Q633 514 635 506 Q642 511 638 528" fill="#2C7A30" />
      <path d="M638 528 Q645 513 651 507 Q653 515 638 528" fill="#388E3C" />
      <path d="M638 528 Q628 516 624 508 Q633 507 638 528" fill="#2C7A30" />
      <path d="M638 528 Q648 514 654 508 Q655 516 638 528" fill="#43A047" />

      {/* ── STRAWBERRY 3 — small ── */}
      <ellipse cx="462" cy="570" rx="22" ry="7" fill="rgba(0,0,0,0.12)" />
      <path d="M462 578 C447 566 443 547 446 537 C449 527 458 523 462 523 C466 523 475 527 478 537 C481 547 477 566 462 578 Z" fill="url(#phil-berry)" filter="url(#phil-shadow)" />
      <ellipse cx="453" cy="536" rx="6" ry="4.5" fill="rgba(255,255,255,0.22)" transform="rotate(-18 453 536)" />
      <ellipse cx="455" cy="538" rx="1.8" ry="2.2" fill="rgba(255,232,70,0.90)" />
      <ellipse cx="467" cy="536" rx="1.8" ry="2.2" fill="rgba(255,232,70,0.90)" />
      <ellipse cx="460" cy="549" rx="1.8" ry="2.2" fill="rgba(255,232,70,0.90)" />
      <ellipse cx="470" cy="547" rx="1.8" ry="2.2" fill="rgba(255,232,70,0.90)" />
      <ellipse cx="454" cy="556" rx="1.8" ry="2.2" fill="rgba(255,232,70,0.90)" />
      <path d="M462 523 Q458 511 460 504 Q466 509 462 523" fill="#2C7A30" />
      <path d="M462 523 Q468 510 473 504 Q475 512 462 523" fill="#388E3C" />
      <path d="M462 523 Q453 512 450 505 Q458 504 462 523" fill="#2C7A30" />

      {/* Scattered leaves */}
      <path d="M390 548 Q376 532 380 520 Q393 524 390 548" fill="#4A7C2F" opacity="0.60" />
      <path d="M758 556 Q773 540 787 546 Q778 560 758 556" fill="#4A7C2F" opacity="0.56" />

      {/* Ambient light overlay */}
      <rect width="1200" height="700" fill="url(#phil-light)" />
    </svg>
  )
}
