import React from "react";
import styled from "styled-components";

const Loader = () => {
  return (
    <Wrapper>
      <svg className="pl" width="240" height="240" viewBox="0 0 240 240">
        <circle
          className="pl__ring pl__ring--a"
          cx="120"
          cy="120"
          r="105"
          fill="none"
          strokeWidth="20"
          strokeLinecap="round"
        />
        <circle
          className="pl__ring pl__ring--b"
          cx="120"
          cy="120"
          r="35"
          fill="none"
          strokeWidth="20"
          strokeLinecap="round"
        />
        <circle
          className="pl__ring pl__ring--c"
          cx="85"
          cy="120"
          r="70"
          fill="none"
          strokeWidth="20"
          strokeLinecap="round"
        />
        <circle
          className="pl__ring pl__ring--d"
          cx="155"
          cy="120"
          r="70"
          fill="none"
          strokeWidth="20"
          strokeLinecap="round"
        />
      </svg>
    </Wrapper>
  );
};

const Wrapper = styled.div`
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;

  /* Glass background overlay */
  background: radial-gradient(
    circle at center,
    rgba(255, 255, 255, 0.6),
    rgba(255, 255, 255, 0.3)
  );
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  z-index: 9999;

  /* MAIN LOADER FLOAT */
  .pl {
    width: 6em;
    height: 6em;
    animation: floatLoader 3s ease-in-out infinite;
    filter: drop-shadow(0 0 20px rgba(108, 99, 255, 0.6));
  }

  .pl__ring {
    animation: ringA 2s linear infinite;
    stroke-dasharray: 0 660;
  }

  .pl__ring--a {
    stroke: #f42f25;
  }

  .pl__ring--b {
    animation-name: ringB;
    stroke: #f49725;
  }

  .pl__ring--c {
    animation-name: ringC;
    stroke: #255ff4;
  }

  .pl__ring--d {
    animation-name: ringD;
    stroke: #f42582;
  }

  /* FLOATING + GLOW */
  @keyframes floatLoader {
    0% {
      transform: translateY(0) scale(1);
      filter: drop-shadow(0 0 15px rgba(108, 99, 255, 0.4));
    }
    50% {
      transform: translateY(-14px) scale(1.08);
      filter: drop-shadow(0 0 35px rgba(108, 99, 255, 0.95));
    }
    100% {
      transform: translateY(0) scale(1);
      filter: drop-shadow(0 0 15px rgba(108, 99, 255, 0.4));
    }
  }

  /* RING ANIMATIONS */
  @keyframes ringA {
    0% {
      stroke-dasharray: 0 660;
      stroke-dashoffset: -330;
    }
    50% {
      stroke-dasharray: 110 550;
      stroke-dashoffset: -500;
    }
    100% {
      stroke-dasharray: 0 660;
      stroke-dashoffset: -990;
    }
  }

  @keyframes ringB {
    0% {
      stroke-dasharray: 0 220;
      stroke-dashoffset: -110;
    }
    50% {
      stroke-dasharray: 40 180;
      stroke-dashoffset: -190;
    }
    100% {
      stroke-dasharray: 0 220;
      stroke-dashoffset: -330;
    }
  }

  @keyframes ringC {
    0% {
      stroke-dasharray: 0 440;
      stroke-dashoffset: 0;
    }
    50% {
      stroke-dasharray: 80 360;
      stroke-dashoffset: -220;
    }
    100% {
      stroke-dasharray: 0 440;
      stroke-dashoffset: -440;
    }
  }

  @keyframes ringD {
    0% {
      stroke-dasharray: 0 440;
      stroke-dashoffset: 0;
    }
    50% {
      stroke-dasharray: 80 360;
      stroke-dashoffset: -220;
    }
    100% {
      stroke-dasharray: 0 440;
      stroke-dashoffset: -440;
    }
  }
`;

export default Loader;
