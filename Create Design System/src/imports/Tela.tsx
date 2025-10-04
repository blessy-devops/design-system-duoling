import svgPaths from "./svg-2me3xgb4t7";
import imgImage from "figma:asset/0654efacb9ad2b56518721df106c5f64477915fc.png";
import imgImage1 from "figma:asset/ee5c08ee8043803edaa4c76bbb142a11d1959e74.png";
import imgImage2 from "figma:asset/748ec7e8f6597f8849e774e2c3a274fe4a764314.png";
import imgImage3 from "figma:asset/a6e6a45e95f634e5c0ef7f7d318bdc3611c3a012.png";
import imgImage4 from "figma:asset/42a7bde88e5f16b0cdefdac24457113c40dfc4cf.png";
import imgImage5 from "figma:asset/cab01c63ccd419fdebd6373bfa8052198cf29031.png";
import imgImage6 from "figma:asset/927083abaa1758731aa2f6ee2eb04f8137dac561.png";
import { imgGroup, imgGroup1, imgGroup2, imgGroup3, imgGroup4 } from "./svg-cgk7c";

function Time() {
  return (
    <div className="absolute h-[54px] left-0 right-[64.25%] top-1/2 translate-y-[-50%]" data-name="Time">
      <p className="absolute font-['SF_Pro:Semibold',_sans-serif] font-[590] inset-[33.96%_36.71%_25.3%_36.96%] leading-[22px] text-[#454a53] text-[17px] text-center" style={{ fontVariationSettings: "'wdth' 100" }}>
        9:41
      </p>
    </div>
  );
}

function Battery() {
  return (
    <div className="absolute bottom-[33.33%] contents left-[calc(50%+25.286px)] top-[42.59%] translate-x-[-50%]" data-name="Battery">
      <div className="absolute bottom-[33.33%] left-[calc(50%+23.786px)] opacity-[0.35] rounded-[4.3px] top-[42.59%] translate-x-[-50%] w-[25px]" data-name="Border">
        <div aria-hidden="true" className="absolute border border-[#333333] border-solid inset-0 pointer-events-none rounded-[4.3px]" />
      </div>
      <div className="absolute bottom-[41.01%] left-[calc(50%+38.286px)] top-[51.45%] translate-x-[-50%] w-[2px]" data-name="Cap">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 5">
          <path d={svgPaths.p1f910a34} fill="var(--fill-0, #333333)" id="Cap" opacity="0.4" />
        </svg>
      </div>
      <div className="absolute bg-[#333333] bottom-[37.04%] left-[calc(50%+23.786px)] rounded-[2.5px] top-[46.3%] translate-x-[-50%] w-[21px]" data-name="Capacity" />
    </div>
  );
}

function Levels() {
  return (
    <div className="absolute h-[54px] left-[64.25%] right-0 top-1/2 translate-y-[-50%]" data-name="Levels">
      <Battery />
      <div className="absolute bottom-[33.4%] left-[calc(50%-4.444px)] top-[43.77%] translate-x-[-50%] w-[17.142px]" data-name="Wifi">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 13">
          <path clipRule="evenodd" d={svgPaths.p1fac3f80} fill="var(--fill-0, #333333)" fillRule="evenodd" id="Wifi" />
        </svg>
      </div>
      <div className="absolute bottom-[33.77%] left-[calc(50%-30.114px)] top-[43.59%] translate-x-[-50%] w-[19.2px]" data-name="Cellular Connection">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 13">
          <path clipRule="evenodd" d={svgPaths.p1e09e400} fill="var(--fill-0, #333333)" fillRule="evenodd" id="Cellular Connection" />
        </svg>
      </div>
    </div>
  );
}

function StatusBarIPhone() {
  return (
    <div className="h-[54px] relative shrink-0 w-[390px]" data-name="Status Bar - iPhone">
      <Time />
      <Levels />
    </div>
  );
}

function EvaArrowBackFill() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="eva:arrow-back-fill">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="eva:arrow-back-fill">
          <path d={svgPaths.p309c0200} fill="var(--fill-0, #B0ADB1)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame2() {
  return (
    <div className="absolute bg-[#5ccf04] h-[16px] left-0 overflow-clip rounded-[9999px] top-1/2 translate-y-[-50%] w-[18px]">
      <div className="absolute bg-[#7cd835] h-[5px] left-[8px] rounded-[99px] top-[3px] w-[4px]" />
    </div>
  );
}

function Frame1() {
  return (
    <div className="basis-0 bg-[#e7e4e7] grow h-[16px] min-h-px min-w-px overflow-clip relative rounded-[9999px] shrink-0">
      <Frame2 />
    </div>
  );
}

function Frame1000005824() {
  return (
    <div className="basis-0 content-stretch flex gap-[8px] grow items-center min-h-px min-w-px relative shrink-0">
      <Frame1 />
    </div>
  );
}

function TopNavBarProgress() {
  return (
    <div className="box-border content-stretch flex gap-[16px] h-[64px] items-center pl-[12px] pr-[16px] py-[20px] relative shrink-0 w-[390px]" data-name="Top Nav bar (progress)">
      <EvaArrowBackFill />
      <Frame1000005824 />
    </div>
  );
}

function MaskGroup() {
  return <div className="absolute contents inset-0" data-name="Mask Group" />;
}

function Group6() {
  return (
    <div className="[mask-clip:no-clip,_no-clip] [mask-composite:intersect,_intersect] [mask-mode:alpha,_alpha] [mask-repeat:no-repeat,_no-repeat] absolute inset-[36.98%_19.41%_0.56%_20.14%] mask-position-[-27.227px,_-27.225px_-37.484px,_-37.484px] mask-size-[135.167px_101.375px,_135.167px_101.375px] opacity-30" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 82 64">
        <g id="Group">
          <path d={svgPaths.p2a6df700} fill="var(--fill-0, #AFAFAF)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group7() {
  return (
    <div className="absolute contents inset-[36.98%_19.41%_0.56%_20.14%]" data-name="Group">
      <Group6 />
    </div>
  );
}

function Group8() {
  return (
    <div className="[mask-clip:no-clip,_no-clip] [mask-composite:intersect,_intersect] [mask-mode:alpha,_alpha] [mask-repeat:no-repeat,_no-repeat] absolute inset-[2.27%_23.19%_14.7%_23.69%] mask-position-[-32.022px,_-32.02px_-2.306px,_-2.306px] mask-size-[135.167px_101.375px,_135.167px_101.375px]" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 72 85">
        <g id="Group">
          <path d={svgPaths.p3ea66f00} fill="var(--fill-0, #58CC02)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group9() {
  return (
    <div className="absolute contents inset-[2.27%_23.19%_14.7%_23.69%]" data-name="Group">
      <Group8 />
    </div>
  );
}

function Group10() {
  return (
    <div className="[mask-clip:no-clip,_no-clip] [mask-composite:intersect,_intersect] [mask-mode:alpha,_alpha] [mask-repeat:no-repeat,_no-repeat] mask-position-[-71px,_-70.999px_-69.632px,_-69.632px] mask-size-[135.167px_101.375px,_135.167px_101.375px] relative size-full" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 5">
        <g id="Group">
          <path d={svgPaths.p3dc36d00} fill="var(--fill-0, #8EE000)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group11() {
  return (
    <div className="[mask-clip:no-clip,_no-clip] [mask-composite:intersect,_intersect] [mask-mode:alpha,_alpha] [mask-repeat:no-repeat,_no-repeat] mask-position-[-62.872px,_-62.871px_-75.984px,_-75.984px] mask-size-[135.167px_101.375px,_135.167px_101.375px] relative size-full" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 4">
        <g id="Group">
          <path d={svgPaths.pdf8fc80} fill="var(--fill-0, #89E219)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group12() {
  return (
    <div className="[mask-clip:no-clip,_no-clip] [mask-composite:intersect,_intersect] [mask-mode:alpha,_alpha] [mask-repeat:no-repeat,_no-repeat] mask-position-[-55.455px,_-55.454px_-70.863px,_-70.863px] mask-size-[135.167px_101.375px,_135.167px_101.375px] relative size-full" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 5">
        <g id="Group">
          <path d={svgPaths.p864e180} fill="var(--fill-0, #8EE000)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group13() {
  return (
    <div className="absolute contents inset-[68.69%_39.39%_19.35%_41.03%]" data-name="Group">
      <div className="absolute flex inset-[68.69%_39.39%_23.99%_52.53%] items-center justify-center">
        <div className="flex-none h-[4.606px] rotate-[162.263deg] scale-y-[-100%] skew-x-[359.845deg] w-[9.984px]">
          <Group10 />
        </div>
      </div>
      <div className="absolute flex inset-[74.95%_45.94%_19.35%_46.52%] items-center justify-center">
        <div className="flex-none h-[3.88px] rotate-[191.87deg] scale-y-[-100%] skew-x-[0.108deg] w-[9.603px]">
          <Group11 />
        </div>
      </div>
      <div className="absolute flex inset-[69.9%_51.46%_25.2%_41.03%] items-center justify-center">
        <div className="flex-none h-[4.594px] rotate-[177.874deg] scale-y-[-100%] w-[9.993px]">
          <Group12 />
        </div>
      </div>
    </div>
  );
}

function Group14() {
  return (
    <div className="[mask-clip:no-clip,_no-clip] [mask-composite:intersect,_intersect] [mask-mode:alpha,_alpha] [mask-repeat:no-repeat,_no-repeat] mask-position-[-40.358px,_-40.356px_-71.533px,_-71.533px] mask-size-[135.167px_101.375px,_135.167px_101.375px] relative size-full" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 17">
        <g id="Group">
          <path d={svgPaths.pe4af200} fill="var(--fill-0, #F49000)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group15() {
  return (
    <div className="absolute contents inset-[69.55%_54.49%_8.9%_28.84%]" data-name="Group">
      <div className="absolute flex inset-[70.56%_55.52%_9.91%_29.86%] items-center justify-center">
        <div className="flex-none h-[16.015px] rotate-[316.279deg] skew-x-[0.264deg] w-[11.966px]">
          <Group14 />
        </div>
      </div>
    </div>
  );
}

function Group16() {
  return (
    <div className="[mask-clip:no-clip,_no-clip] [mask-composite:intersect,_intersect] [mask-mode:alpha,_alpha] [mask-repeat:no-repeat,_no-repeat] mask-position-[-78.856px,_-78.855px_-71.525px,_-71.525px] mask-size-[135.167px_101.375px,_135.167px_101.375px] relative size-full" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 17">
        <g id="Group">
          <path d={svgPaths.p23e40300} fill="var(--fill-0, #F49000)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group17() {
  return (
    <div className="absolute contents inset-[70.55%_26.83%_10.45%_58.34%]" data-name="Group">
      <div className="absolute flex inset-[70.56%_26.84%_10.45%_58.34%] items-center justify-center">
        <div className="flex-none h-[16.026px] rotate-[231.724deg] scale-y-[-100%] skew-x-[0.258deg] w-[11.959px]">
          <Group16 />
        </div>
      </div>
    </div>
  );
}

function Group18() {
  return (
    <div className="[mask-clip:no-clip,_no-clip] [mask-composite:intersect,_intersect] [mask-mode:alpha,_alpha] [mask-repeat:no-repeat,_no-repeat] mask-position-[-76.56px,_-76.559px_-45.222px,_-45.222px] mask-size-[135.167px_101.375px,_135.167px_101.375px] relative size-full" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 37">
        <g id="Group">
          <path d={svgPaths.p1c0e4770} fill="var(--fill-0, #58CC02)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group19() {
  return (
    <div className="absolute contents inset-[44.61%_22.82%_18.76%_56.64%]" data-name="Group">
      <div className="absolute flex inset-[44.61%_22.82%_18.76%_56.64%] items-center justify-center">
        <div className="flex-none h-[36.681px] rotate-[359.033deg] skew-x-[0.054deg] w-[27.103px]">
          <Group18 />
        </div>
      </div>
    </div>
  );
}

function Group20() {
  return (
    <div className="[mask-clip:no-clip,_no-clip] [mask-composite:intersect,_intersect] [mask-mode:alpha,_alpha] [mask-repeat:no-repeat,_no-repeat] mask-position-[-77.92px,_-77.919px_-63.829px,_-63.829px] mask-size-[135.167px_101.375px,_135.167px_101.375px] relative size-full" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}')` }}>
      <div className="absolute inset-[-28.64%_-20.59%_-28.65%_-20.69%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 34 27">
          <g id="Group">
            <path d={svgPaths.p18b28f00} id="Vector" stroke="var(--stroke-0, #58A700)" strokeLinecap="round" strokeWidth="9.65306" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group21() {
  return (
    <div className="absolute contents inset-[62.96%_24.81%_20.05%_57.65%]" data-name="Group">
      <div className="absolute flex inset-[62.96%_24.81%_20.05%_57.65%] items-center justify-center">
        <div className="flex-none h-[16.847px] rotate-[359.091deg] skew-x-[0.048deg] w-[23.431px]">
          <Group20 />
        </div>
      </div>
    </div>
  );
}

function Group23() {
  return (
    <div className="[mask-clip:no-clip,_no-clip,_no-clip] [mask-composite:intersect,_intersect,_intersect] [mask-mode:alpha,_alpha,_alpha] [mask-repeat:no-repeat,_no-repeat,_no-repeat] absolute inset-[29.96%_42.5%_46.3%_43.06%] mask-position-[-58.205px,_-58.204px,_-37.083px_-30.371px,_-30.371px,_-27.905px] mask-size-[135.167px_101.375px,_135.167px_101.375px,_92.909px_98.499px]" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}'), url('${imgGroup2}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 25">
        <g id="Group">
          <path d={svgPaths.p10c8bd00} fill="var(--fill-0, #89E219)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group24() {
  return (
    <div className="absolute contents inset-[29.96%_42.5%_46.3%_43.06%]" data-name="Group">
      <Group23 />
    </div>
  );
}

function Group25() {
  return (
    <div className="[mask-clip:no-clip,_no-clip,_no-clip] [mask-composite:intersect,_intersect,_intersect] [mask-mode:alpha,_alpha,_alpha] [mask-repeat:no-repeat,_no-repeat,_no-repeat] absolute inset-[22.56%_29.47%_62.33%_59.63%] mask-position-[-80.603px,_-80.601px,_-59.48px_-22.866px,_-22.866px,_-20.4px] mask-size-[135.167px_101.375px,_135.167px_101.375px,_92.909px_98.499px]" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}'), url('${imgGroup2}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 16">
        <g id="Group">
          <path d={svgPaths.p2b1e6400} fill="var(--fill-0, #89E219)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group26() {
  return (
    <div className="absolute contents inset-[22.56%_29.47%_62.33%_59.63%]" data-name="Group">
      <Group25 />
    </div>
  );
}

function Group27() {
  return (
    <div className="[mask-clip:no-clip,_no-clip,_no-clip] [mask-composite:intersect,_intersect,_intersect] [mask-mode:alpha,_alpha,_alpha] [mask-repeat:no-repeat,_no-repeat,_no-repeat] absolute inset-[19.73%_34.19%_65.21%_54.91%] mask-position-[-74.217px,_-74.216px,_-53.095px_-20.004px,_-20.004px,_-17.537px] mask-size-[135.167px_101.375px,_135.167px_101.375px,_92.909px_98.499px]" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}'), url('${imgGroup2}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 16">
        <g id="Group">
          <path d={svgPaths.p3fe55080} fill="var(--fill-0, #89E219)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group28() {
  return (
    <div className="absolute contents inset-[19.73%_34.19%_65.21%_54.91%]" data-name="Group">
      <Group27 />
    </div>
  );
}

function Group29() {
  return (
    <div className="[mask-clip:no-clip,_no-clip,_no-clip] [mask-composite:intersect,_intersect,_intersect] [mask-mode:alpha,_alpha,_alpha] [mask-repeat:no-repeat,_no-repeat,_no-repeat] absolute inset-[19.73%_54.19%_65.21%_34.9%] mask-position-[-47.175px,_-47.174px,_-26.052px_-20.004px,_-20.004px,_-17.537px] mask-size-[135.167px_101.375px,_135.167px_101.375px,_92.909px_98.499px]" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}'), url('${imgGroup2}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 16">
        <g id="Group">
          <path d={svgPaths.p32b78f00} fill="var(--fill-0, #89E219)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group30() {
  return (
    <div className="absolute contents inset-[19.73%_54.19%_65.21%_34.9%]" data-name="Group">
      <Group29 />
    </div>
  );
}

function Group31() {
  return (
    <div className="[mask-clip:no-clip,_no-clip,_no-clip] [mask-composite:intersect,_intersect,_intersect] [mask-mode:alpha,_alpha,_alpha] [mask-repeat:no-repeat,_no-repeat,_no-repeat] absolute inset-[22.56%_58.97%_62.33%_30.14%] mask-position-[-40.73px,_-40.729px,_-19.608px_-22.866px,_-22.866px,_-20.4px] mask-size-[135.167px_101.375px,_135.167px_101.375px,_92.909px_98.499px]" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}'), url('${imgGroup2}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 16">
        <g id="Group">
          <path d={svgPaths.p3e09a380} fill="var(--fill-0, #89E219)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group32() {
  return (
    <div className="absolute contents inset-[22.56%_58.97%_62.33%_30.14%]" data-name="Group">
      <Group31 />
    </div>
  );
}

function Group33() {
  return (
    <div className="[mask-clip:no-clip,_no-clip,_no-clip] [mask-composite:intersect,_intersect,_intersect] [mask-mode:alpha,_alpha,_alpha] [mask-repeat:no-repeat,_no-repeat,_no-repeat] absolute inset-[26.67%_25.19%_37.23%_53.12%] mask-position-[-71.799px,_-71.797px,_-50.676px_-27.039px,_-27.039px,_-24.573px] mask-size-[135.167px_101.375px,_135.167px_101.375px,_92.909px_98.499px]" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}'), url('${imgGroup2}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 37">
        <g id="Group">
          <path d={svgPaths.p16ef6500} fill="var(--fill-0, #89E219)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group34() {
  return (
    <div className="absolute contents inset-[26.67%_25.19%_37.23%_53.12%]" data-name="Group">
      <Group33 />
    </div>
  );
}

function Group35() {
  return (
    <div className="[mask-clip:no-clip,_no-clip,_no-clip] [mask-composite:intersect,_intersect,_intersect] [mask-mode:alpha,_alpha,_alpha] [mask-repeat:no-repeat,_no-repeat,_no-repeat] absolute inset-[26.67%_52.51%_37.23%_25.8%] mask-position-[-34.877px,_-34.875px,_-13.754px_-27.039px,_-27.039px,_-24.573px] mask-size-[135.167px_101.375px,_135.167px_101.375px,_92.909px_98.499px]" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}'), url('${imgGroup2}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 37">
        <g id="Group">
          <path d={svgPaths.p374e7480} fill="var(--fill-0, #89E219)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group36() {
  return (
    <div className="absolute contents inset-[26.67%_52.51%_37.23%_25.8%]" data-name="Group">
      <Group35 />
    </div>
  );
}

function Group37() {
  return (
    <div className="[mask-clip:no-clip,_no-clip,_no-clip] [mask-composite:intersect,_intersect,_intersect] [mask-mode:alpha,_alpha,_alpha] [mask-repeat:no-repeat,_no-repeat,_no-repeat] absolute inset-[32.03%_55.63%_42.26%_29.57%] mask-position-[-39.973px,_-39.972px,_-18.85px_-32.47px,_-32.47px,_-30.004px] mask-size-[135.167px_101.375px,_135.167px_101.375px,_92.909px_98.499px]" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}'), url('${imgGroup2}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 27">
        <g id="Group">
          <path d={svgPaths.p2722b200} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group38() {
  return (
    <div className="absolute contents inset-[32.03%_55.63%_42.26%_29.57%]" data-name="Group">
      <Group37 />
    </div>
  );
}

function Group39() {
  return (
    <div className="[mask-clip:no-clip,_no-clip,_no-clip] [mask-composite:intersect,_intersect,_intersect] [mask-mode:alpha,_alpha,_alpha] [mask-repeat:no-repeat,_no-repeat,_no-repeat] absolute inset-[32.03%_55.63%_42.26%_29.58%] mask-position-[-39.975px,_-39.974px,_-18.853px_-32.467px,_-32.467px,_-30.001px] mask-size-[135.167px_101.375px,_135.167px_101.375px,_92.909px_98.499px]" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}'), url('${imgGroup2}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 27">
        <g id="Group">
          <path d={svgPaths.p2722b200} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group40() {
  return (
    <div className="absolute contents inset-[32.03%_55.63%_42.26%_29.58%]" data-name="Group">
      <Group39 />
    </div>
  );
}

function Group41() {
  return (
    <div className="absolute contents inset-[32.03%_55.63%_42.26%_29.58%]" data-name="Group">
      <Group40 />
    </div>
  );
}

function Group42() {
  return (
    <div className="absolute contents inset-[32.03%_55.63%_42.26%_29.58%]" data-name="Group">
      <Group41 />
    </div>
  );
}

function Group43() {
  return (
    <div className="[mask-clip:no-clip,_no-clip,_no-clip] [mask-composite:intersect,_intersect,_intersect] [mask-mode:alpha,_alpha,_alpha] [mask-repeat:no-repeat,_no-repeat,_no-repeat] absolute inset-[36.52%_57.5%_48.78%_34.82%] mask-position-[-47.066px,_-47.065px,_-25.944px_-37.022px,_-37.022px,_-34.556px] mask-size-[135.167px_101.375px,_135.167px_101.375px,_92.909px_98.499px]" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}'), url('${imgGroup2}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 15">
        <g id="Group">
          <path d={svgPaths.pb907280} fill="var(--fill-0, #4B4B4B)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group44() {
  return (
    <div className="absolute contents inset-[36.52%_57.5%_48.78%_34.82%]" data-name="Group">
      <Group43 />
    </div>
  );
}

function Group45() {
  return (
    <div className="absolute contents inset-[36.52%_57.5%_48.78%_34.82%]" data-name="Group">
      <Group44 />
    </div>
  );
}

function MaskGroup4() {
  return (
    <div className="absolute contents inset-[32.03%_55.63%_42.26%_29.58%]" data-name="Mask Group">
      <Group42 />
      <Group45 />
    </div>
  );
}

function Group46() {
  return (
    <div className="[mask-clip:no-clip,_no-clip,_no-clip] [mask-composite:intersect,_intersect,_intersect] [mask-mode:alpha,_alpha,_alpha] [mask-repeat:no-repeat,_no-repeat,_no-repeat] absolute inset-[32.03%_55.63%_42.26%_29.58%] mask-position-[-39.975px,_-39.974px,_-18.853px_-32.467px,_-32.467px,_-30.001px] mask-size-[135.167px_101.375px,_135.167px_101.375px,_92.909px_98.499px]" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}'), url('${imgGroup2}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 27">
        <g id="Group">
          <path d={svgPaths.p2722b200} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group47() {
  return (
    <div className="absolute contents inset-[32.03%_55.63%_42.26%_29.58%]" data-name="Group">
      <Group46 />
    </div>
  );
}

function Group48() {
  return (
    <div className="absolute contents inset-[32.03%_55.63%_42.26%_29.58%]" data-name="Group">
      <Group47 />
    </div>
  );
}

function Group49() {
  return (
    <div className="absolute contents inset-[32.03%_55.63%_42.26%_29.58%]" data-name="Group">
      <Group48 />
    </div>
  );
}

function Group50() {
  return (
    <div className="[mask-clip:no-clip,_no-clip,_no-clip] [mask-composite:intersect,_intersect,_intersect] [mask-mode:alpha,_alpha,_alpha] [mask-repeat:no-repeat,_no-repeat,_no-repeat] absolute inset-[36.52%_62.56%_57.44%_32.81%] mask-position-[-44.351px,_-44.35px,_-23.228px_-37.022px,_-37.022px,_-34.556px] mask-size-[135.167px_101.375px,_135.167px_101.375px,_92.909px_98.499px]" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}'), url('${imgGroup2}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 7">
        <g id="Group">
          <path d={svgPaths.p456f800} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group51() {
  return (
    <div className="absolute contents inset-[36.52%_62.56%_57.44%_32.81%]" data-name="Group">
      <Group50 />
    </div>
  );
}

function Group52() {
  return (
    <div className="absolute contents inset-[36.52%_62.56%_57.44%_32.81%]" data-name="Group">
      <Group51 />
    </div>
  );
}

function MaskGroup5() {
  return (
    <div className="absolute contents inset-[32.03%_55.63%_42.26%_29.58%]" data-name="Mask Group">
      <Group49 />
      <Group52 />
    </div>
  );
}

function Group53() {
  return (
    <div className="[mask-clip:no-clip,_no-clip,_no-clip] [mask-composite:intersect,_intersect,_intersect] [mask-mode:alpha,_alpha,_alpha] [mask-repeat:no-repeat,_no-repeat,_no-repeat] absolute inset-[32.03%_28.95%_42.26%_56.25%] mask-position-[-76.025px,_-76.024px,_-54.902px_-32.47px,_-32.47px,_-30.004px] mask-size-[135.167px_101.375px,_135.167px_101.375px,_92.909px_98.499px]" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}'), url('${imgGroup2}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 27">
        <g id="Group">
          <path d={svgPaths.p28df5100} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group54() {
  return (
    <div className="absolute contents inset-[32.03%_28.95%_42.26%_56.25%]" data-name="Group">
      <Group53 />
    </div>
  );
}

function Group55() {
  return (
    <div className="[mask-clip:no-clip,_no-clip,_no-clip] [mask-composite:intersect,_intersect,_intersect] [mask-mode:alpha,_alpha,_alpha] [mask-repeat:no-repeat,_no-repeat,_no-repeat] absolute inset-[32.03%_28.95%_42.26%_56.25%] mask-position-[-76.027px,_-76.026px,_-54.904px_-32.467px,_-32.467px,_-30.001px] mask-size-[135.167px_101.375px,_135.167px_101.375px,_92.909px_98.499px]" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}'), url('${imgGroup2}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 27">
        <g id="Group">
          <path d={svgPaths.p28df5100} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group56() {
  return (
    <div className="absolute contents inset-[32.03%_28.95%_42.26%_56.25%]" data-name="Group">
      <Group55 />
    </div>
  );
}

function Group57() {
  return (
    <div className="absolute contents inset-[32.03%_28.95%_42.26%_56.25%]" data-name="Group">
      <Group56 />
    </div>
  );
}

function Group58() {
  return (
    <div className="absolute contents inset-[32.03%_28.95%_42.26%_56.25%]" data-name="Group">
      <Group57 />
    </div>
  );
}

function Group59() {
  return (
    <div className="[mask-clip:no-clip,_no-clip,_no-clip] [mask-composite:intersect,_intersect,_intersect] [mask-mode:alpha,_alpha,_alpha] [mask-repeat:no-repeat,_no-repeat,_no-repeat] absolute inset-[36.52%_34.2%_48.78%_58.12%] mask-position-[-78.56px,_-78.559px,_-57.437px_-37.022px,_-37.022px,_-34.556px] mask-size-[135.167px_101.375px,_135.167px_101.375px,_92.909px_98.499px]" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}'), url('${imgGroup2}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 15">
        <g id="Group">
          <path d={svgPaths.p28b9a900} fill="var(--fill-0, #4B4B4B)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group60() {
  return (
    <div className="absolute contents inset-[36.52%_34.2%_48.78%_58.12%]" data-name="Group">
      <Group59 />
    </div>
  );
}

function Group61() {
  return (
    <div className="absolute contents inset-[36.52%_34.2%_48.78%_58.12%]" data-name="Group">
      <Group60 />
    </div>
  );
}

function MaskGroup6() {
  return (
    <div className="absolute contents inset-[32.03%_28.95%_42.26%_56.25%]" data-name="Mask Group">
      <Group58 />
      <Group61 />
    </div>
  );
}

function Group62() {
  return (
    <div className="[mask-clip:no-clip,_no-clip,_no-clip] [mask-composite:intersect,_intersect,_intersect] [mask-mode:alpha,_alpha,_alpha] [mask-repeat:no-repeat,_no-repeat,_no-repeat] absolute inset-[32.03%_28.95%_42.26%_56.25%] mask-position-[-76.027px,_-76.026px,_-54.904px_-32.467px,_-32.467px,_-30.001px] mask-size-[135.167px_101.375px,_135.167px_101.375px,_92.909px_98.499px]" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}'), url('${imgGroup2}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 27">
        <g id="Group">
          <path d={svgPaths.p28df5100} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group63() {
  return (
    <div className="absolute contents inset-[32.03%_28.95%_42.26%_56.25%]" data-name="Group">
      <Group62 />
    </div>
  );
}

function Group64() {
  return (
    <div className="absolute contents inset-[32.03%_28.95%_42.26%_56.25%]" data-name="Group">
      <Group63 />
    </div>
  );
}

function Group65() {
  return (
    <div className="absolute contents inset-[32.03%_28.95%_42.26%_56.25%]" data-name="Group">
      <Group64 />
    </div>
  );
}

function Group66() {
  return (
    <div className="[mask-clip:no-clip,_no-clip,_no-clip] [mask-composite:intersect,_intersect,_intersect] [mask-mode:alpha,_alpha,_alpha] [mask-repeat:no-repeat,_no-repeat,_no-repeat] absolute inset-[36.52%_39.13%_57.44%_56.25%] mask-position-[-76.026px,_-76.025px,_-54.904px_-37.022px,_-37.022px,_-34.556px] mask-size-[135.167px_101.375px,_135.167px_101.375px,_92.909px_98.499px]" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}'), url('${imgGroup2}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 7">
        <g id="Group">
          <path d={svgPaths.p1ac46100} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group67() {
  return (
    <div className="absolute contents inset-[36.52%_39.13%_57.44%_56.25%]" data-name="Group">
      <Group66 />
    </div>
  );
}

function Group68() {
  return (
    <div className="absolute contents inset-[36.52%_39.13%_57.44%_56.25%]" data-name="Group">
      <Group67 />
    </div>
  );
}

function MaskGroup7() {
  return (
    <div className="absolute contents inset-[32.03%_28.95%_42.26%_56.25%]" data-name="Mask Group">
      <Group65 />
      <Group68 />
    </div>
  );
}

function Group70() {
  return <div className="absolute bottom-full contents left-0 right-full top-0" data-name="Group" />;
}

function Group73() {
  return <div className="absolute contents inset-[164.52%_-156.55%_-64.52%_256.55%]" data-name="Group" />;
}

function Group76() {
  return <div className="absolute contents inset-[30.2%_22.2%_-39.58%_53.22%]" data-name="Group" />;
}

function Group77() {
  return (
    <div className="[mask-clip:no-clip,_no-clip,_no-clip] [mask-composite:intersect,_intersect,_intersect] [mask-mode:alpha,_alpha,_alpha] [mask-repeat:no-repeat,_no-repeat,_no-repeat] absolute inset-[48%_45.76%_40.32%_46.53%] mask-position-[-62.896px,_-62.895px,_-41.773px_-48.657px,_-48.657px,_-46.191px] mask-size-[135.167px_101.375px,_135.167px_101.375px,_92.909px_98.499px]" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}'), url('${imgGroup2}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 12">
        <g id="Group">
          <path d={svgPaths.p1f04e500} fill="var(--fill-0, #F49000)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group78() {
  return (
    <div className="[mask-clip:no-clip,_no-clip,_no-clip] [mask-composite:intersect,_intersect,_intersect] [mask-mode:alpha,_alpha,_alpha] [mask-repeat:no-repeat,_no-repeat,_no-repeat] absolute inset-[48.46%_46.8%_44.67%_47.57%] mask-position-[-64.302px,_-64.301px,_-43.18px_-49.129px,_-49.129px,_-46.663px] mask-size-[135.167px_101.375px,_135.167px_101.375px,_92.909px_98.499px]" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}'), url('${imgGroup2}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 7">
        <g id="Group">
          <path d={svgPaths.p5d73300} fill="var(--fill-0, #B06800)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group79() {
  return (
    <div className="absolute contents inset-[48%_45.76%_40.32%_46.53%]" data-name="Group">
      <Group77 />
      <Group78 />
    </div>
  );
}

function Group80() {
  return (
    <div className="[mask-clip:no-clip,_no-clip,_no-clip] [mask-composite:intersect,_intersect,_intersect] [mask-mode:alpha,_alpha,_alpha] [mask-repeat:no-repeat,_no-repeat,_no-repeat] absolute inset-[50.17%_45.65%_44.3%_46.43%] mask-position-[-62.756px,_-62.755px,_-41.633px_-50.865px,_-50.865px,_-48.398px] mask-size-[135.167px_101.375px,_135.167px_101.375px,_92.909px_98.499px]" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}'), url('${imgGroup2}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 6">
        <g id="Group">
          <path d={svgPaths.p3d741680} fill="var(--fill-0, #F49000)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group81() {
  return (
    <div className="absolute contents inset-[50.17%_45.65%_44.3%_46.43%]" data-name="Group">
      <Group80 />
    </div>
  );
}

function Group82() {
  return (
    <div className="[mask-clip:no-clip,_no-clip,_no-clip] [mask-composite:intersect,_intersect,_intersect] [mask-mode:alpha,_alpha,_alpha] [mask-repeat:no-repeat,_no-repeat,_no-repeat] absolute inset-[50.05%_46.61%_45.49%_47.51%] mask-position-[-64.221px,_-64.22px,_-43.098px_-50.737px,_-50.737px,_-48.271px] mask-size-[135.167px_101.375px,_135.167px_101.375px,_92.909px_98.499px]" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}'), url('${imgGroup2}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 5">
        <g id="Group">
          <path d={svgPaths.p11355372} fill="var(--fill-0, #A96606)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group83() {
  return (
    <div className="absolute contents inset-[50.05%_46.61%_45.49%_47.51%]" data-name="Group">
      <Group82 />
    </div>
  );
}

function Group84() {
  return (
    <div className="[mask-clip:no-clip,_no-clip,_no-clip] [mask-composite:intersect,_intersect,_intersect] [mask-mode:alpha,_alpha,_alpha] [mask-repeat:no-repeat,_no-repeat,_no-repeat] absolute inset-[50.05%_46.61%_45.49%_47.52%] mask-position-[-64.223px,_-64.222px,_-43.101px_-50.737px,_-50.737px,_-48.271px] mask-size-[135.167px_101.375px,_135.167px_101.375px,_92.909px_98.499px]" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}'), url('${imgGroup2}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 5">
        <g id="Group">
          <path d={svgPaths.p11355372} fill="var(--fill-0, #A96606)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group85() {
  return (
    <div className="absolute contents inset-[50.05%_46.61%_45.49%_47.52%]" data-name="Group">
      <Group84 />
    </div>
  );
}

function Group86() {
  return (
    <div className="absolute contents inset-[50.05%_46.61%_45.49%_47.52%]" data-name="Group">
      <Group85 />
    </div>
  );
}

function Group87() {
  return (
    <div className="absolute contents inset-[50.05%_46.61%_45.49%_47.52%]" data-name="Group">
      <Group86 />
    </div>
  );
}

function Group88() {
  return (
    <div className="[mask-clip:no-clip,_no-clip,_no-clip] [mask-composite:intersect,_intersect,_intersect] [mask-mode:alpha,_alpha,_alpha] [mask-repeat:no-repeat,_no-repeat,_no-repeat] absolute inset-[53.24%_46.61%_43.81%_47.26%] mask-position-[-63.881px,_-63.879px,_-42.758px_-53.976px,_-53.976px,_-51.51px] mask-size-[135.167px_101.375px,_135.167px_101.375px,_92.909px_98.499px]" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}'), url('${imgGroup2}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 3">
        <g id="Group">
          <path d={svgPaths.p2ed0de00} fill="var(--fill-0, #FFCAFF)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group89() {
  return (
    <div className="absolute contents inset-[53.24%_46.61%_43.81%_47.26%]" data-name="Group">
      <Group88 />
    </div>
  );
}

function Group90() {
  return (
    <div className="absolute contents inset-[53.24%_46.61%_43.81%_47.26%]" data-name="Group">
      <Group89 />
    </div>
  );
}

function MaskGroup8() {
  return (
    <div className="absolute contents inset-[50.05%_46.61%_45.49%_47.52%]" data-name="Mask Group">
      <Group87 />
      <Group90 />
    </div>
  );
}

function Group91() {
  return (
    <div className="[mask-clip:no-clip,_no-clip,_no-clip] [mask-composite:intersect,_intersect,_intersect] [mask-mode:alpha,_alpha,_alpha] [mask-repeat:no-repeat,_no-repeat,_no-repeat] absolute inset-[48%_44.38%_44.13%_45.04%] mask-position-[-60.881px,_-60.88px,_-39.758px_-48.657px,_-48.657px,_-46.191px] mask-size-[135.167px_101.375px,_135.167px_101.375px,_92.909px_98.499px]" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}'), url('${imgGroup2}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 8">
        <g id="Group">
          <path d={svgPaths.p2c930000} fill="var(--fill-0, #FFC200)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group92() {
  return (
    <div className="absolute contents inset-[48%_44.38%_44.13%_45.04%]" data-name="Group">
      <Group91 />
    </div>
  );
}

function Group93() {
  return (
    <div className="[mask-clip:no-clip,_no-clip,_no-clip] [mask-composite:intersect,_intersect,_intersect] [mask-mode:alpha,_alpha,_alpha] [mask-repeat:no-repeat,_no-repeat,_no-repeat] mask-position-[-66.508px,_-66.507px,_-45.385px_-51.051px,_-51.051px,_-48.585px] mask-size-[135.167px_101.375px,_135.167px_101.375px,_92.909px_98.499px] relative size-full" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}'), url('${imgGroup2}')` }}>
      <div className="absolute inset-[-394.29%_-45.81%_-394.36%_-45.81%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 4">
          <g id="Group">
            <path d={svgPaths.p1415be00} id="Vector" stroke="var(--stroke-0, #FFDE00)" strokeLinecap="round" strokeWidth="2.89643" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group94() {
  return (
    <div className="absolute contents inset-[50.36%_48.45%_49.19%_49.21%]" data-name="Group">
      <div className="absolute flex inset-[50.36%_48.45%_49.19%_49.21%] items-center justify-center">
        <div className="flex-none h-[0.367px] rotate-[1.685deg] skew-x-[359.931deg] w-[3.162px]">
          <Group93 />
        </div>
      </div>
    </div>
  );
}

function Group95() {
  return (
    <div className="absolute contents inset-[19.73%_-156.55%_-64.52%_25.8%]" data-name="Group">
      <Group24 />
      <Group26 />
      <Group28 />
      <Group30 />
      <Group32 />
      <Group34 />
      <Group36 />
      <Group38 />
      <MaskGroup4 />
      <MaskGroup5 />
      <Group54 />
      <MaskGroup6 />
      <MaskGroup7 />
      <Group70 />
      <Group73 />
      <Group76 />
      <Group79 />
      <Group81 />
      <Group83 />
      <MaskGroup8 />
      <Group92 />
      <Group94 />
    </div>
  );
}

function MaskGroup9() {
  return (
    <div className="absolute contents inset-[2.43%_15.63%_0.4%_15.63%]" data-name="Mask Group">
      <Group95 />
    </div>
  );
}

function Group97() {
  return (
    <div className="[mask-clip:no-clip,_no-clip,_no-clip] [mask-composite:intersect,_intersect,_intersect] [mask-mode:alpha,_alpha,_alpha] [mask-repeat:no-repeat,_no-repeat,_no-repeat] mask-position-[-86.138px,_-86.137px,_-23.094px_-54.192px,_-54.192px,_-8.164px] mask-size-[135.167px_101.375px,_135.167px_101.375px,_48.004px_44.36px] relative size-full" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}'), url('${imgGroup3}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 14">
        <g id="Group">
          <path d={svgPaths.p2b6ffa00} fill="var(--fill-0, #FFBEE5)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group98() {
  return (
    <div className="absolute contents inset-[53.46%_23.33%_29.88%_63.73%]" data-name="Group">
      <div className="absolute flex inset-[53.46%_23.33%_29.88%_63.73%] items-center justify-center">
        <div className="flex-none h-[13.028px] rotate-[234.865deg] skew-x-[359.15deg] w-[11.68px]">
          <Group97 />
        </div>
      </div>
    </div>
  );
}

function Group99() {
  return (
    <div className="[mask-clip:no-clip,_no-clip,_no-clip] [mask-composite:intersect,_intersect,_intersect] [mask-mode:alpha,_alpha,_alpha] [mask-repeat:no-repeat,_no-repeat,_no-repeat] mask-position-[-70.433px,_-70.431px,_-7.388px_-57.279px,_-57.279px,_-11.252px] mask-size-[135.167px_101.375px,_135.167px_101.375px,_48.004px_44.36px] relative size-full" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}'), url('${imgGroup3}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 27">
        <g id="Group">
          <path d={svgPaths.p29e18c0} fill="var(--fill-0, #FFEDBF)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group100() {
  return (
    <div className="absolute contents inset-[56.5%_26.69%_19.32%_52.11%]" data-name="Group">
      <div className="absolute flex inset-[56.5%_26.69%_19.32%_52.11%] items-center justify-center">
        <div className="flex-none h-[26.549px] rotate-[234.867deg] skew-x-[359.155deg] w-[11.684px]">
          <Group99 />
        </div>
      </div>
    </div>
  );
}

function Group101() {
  return (
    <div className="[mask-clip:no-clip,_no-clip,_no-clip] [mask-composite:intersect,_intersect,_intersect] [mask-mode:alpha,_alpha,_alpha] [mask-repeat:no-repeat,_no-repeat,_no-repeat] mask-position-[-75.427px,_-75.426px,_-12.383px_-57.699px,_-57.699px,_-11.672px] mask-size-[135.167px_101.375px,_135.167px_101.375px,_48.004px_44.36px] relative size-full" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}'), url('${imgGroup3}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 20">
        <g id="Group">
          <path d={svgPaths.p24955c00} fill="var(--fill-0, #FFDE32)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group102() {
  return (
    <div className="absolute contents inset-[56.92%_27.15%_22.68%_55.8%]" data-name="Group">
      <div className="absolute flex inset-[56.92%_27.15%_22.68%_55.8%] items-center justify-center">
        <div className="flex-none h-[19.753px] rotate-[234.866deg] skew-x-[359.151deg] w-[11.682px]">
          <Group101 />
        </div>
      </div>
    </div>
  );
}

function Group103() {
  return (
    <div className="[mask-clip:no-clip,_no-clip,_no-clip] [mask-composite:intersect,_intersect,_intersect] [mask-mode:alpha,_alpha,_alpha] [mask-repeat:no-repeat,_no-repeat,_no-repeat] mask-position-[-84.331px,_-84.33px,_-21.287px_-67.321px,_-67.321px,_-21.293px] mask-size-[135.167px_101.375px,_135.167px_101.375px,_48.004px_44.36px] relative size-full" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}'), url('${imgGroup3}')` }}>
      <div className="absolute inset-[-5.43%_-0.53px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 12">
          <g id="Group">
            <path d="M1 10.7864L1 1" id="Line" stroke="var(--stroke-0, #FFC000)" strokeLinecap="round" strokeWidth="1.06202" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group104() {
  return (
    <div className="absolute contents inset-[66.41%_31.63%_28.15%_62.39%]" data-name="Group">
      <div className="absolute flex inset-[66.41%_31.63%_28.15%_62.39%] items-center justify-center">
        <div className="flex-none h-[9.786px] rotate-[234.874deg] skew-x-[359.167deg] w-[2.578e_-7px]">
          <Group103 />
        </div>
      </div>
    </div>
  );
}

function Group105() {
  return (
    <div className="[mask-clip:no-clip,_no-clip,_no-clip] [mask-composite:intersect,_intersect,_intersect] [mask-mode:alpha,_alpha,_alpha] [mask-repeat:no-repeat,_no-repeat,_no-repeat] mask-position-[-72.521px,_-72.52px,_-9.477px_-73.791px,_-73.791px,_-27.763px] mask-size-[135.167px_101.375px,_135.167px_101.375px,_48.004px_44.36px] relative size-full" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}'), url('${imgGroup3}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 3">
        <g id="Group">
          <path d={svgPaths.p4320172} fill="var(--fill-0, #606060)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group106() {
  return (
    <div className="absolute contents inset-[72.79%_42.92%_22.23%_53.65%]" data-name="Group">
      <div className="absolute flex inset-[72.79%_42.92%_22.23%_53.65%] items-center justify-center">
        <div className="flex-none h-[2.508px] rotate-[234.866deg] skew-x-[359.152deg] w-[4.442px]">
          <Group105 />
        </div>
      </div>
    </div>
  );
}

function Group107() {
  return (
    <div className="[mask-clip:no-clip,_no-clip,_no-clip] [mask-composite:intersect,_intersect,_intersect] [mask-mode:alpha,_alpha,_alpha] [mask-repeat:no-repeat,_no-repeat,_no-repeat] mask-position-[-90.46px,_-90.458px,_-27.416px_-57.091px,_-57.091px,_-11.064px] mask-size-[135.167px_101.375px,_135.167px_101.375px,_48.004px_44.36px] relative size-full" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}'), url('${imgGroup3}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 3">
        <g id="Group">
          <path d={svgPaths.p1ef6e940} fill="var(--fill-0, #C4C4C4)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group108() {
  return (
    <div className="absolute contents inset-[56.32%_26.48%_32.79%_66.93%]" data-name="Group">
      <div className="absolute flex inset-[56.32%_26.48%_32.79%_66.93%] items-center justify-center">
        <div className="flex-none h-[2.658px] rotate-[234.869deg] skew-x-[359.157deg] w-[11.674px]">
          <Group107 />
        </div>
      </div>
    </div>
  );
}

function Group109() {
  return (
    <div className="[mask-clip:no-clip,_no-clip,_no-clip] [mask-composite:intersect,_intersect,_intersect] [mask-mode:alpha,_alpha,_alpha] [mask-repeat:no-repeat,_no-repeat,_no-repeat] mask-position-[-81.469px,_-81.468px,_-18.425px_-63.262px,_-63.262px,_-17.235px] mask-size-[135.167px_101.375px,_135.167px_101.375px,_48.004px_44.36px] relative size-full" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}'), url('${imgGroup3}')` }}>
      <div className="absolute inset-[-5.43%_-0.53px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 12">
          <g id="Group">
            <path d="M1 10.7864L1 1" id="Line" stroke="var(--stroke-0, #FFC000)" strokeLinecap="round" strokeWidth="1.06202" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group110() {
  return (
    <div className="absolute contents inset-[62.4%_33.74%_32.16%_60.27%]" data-name="Group">
      <div className="absolute flex inset-[62.4%_33.74%_32.16%_60.27%] items-center justify-center">
        <div className="flex-none h-[9.786px] rotate-[234.874deg] skew-x-[359.167deg] w-[2.578e_-7px]">
          <Group109 />
        </div>
      </div>
    </div>
  );
}

function Group111() {
  return (
    <div className="absolute contents inset-[53.45%_23.33%_19.32%_52.11%]" data-name="Group">
      <Group98 />
      <Group100 />
      <Group102 />
      <Group104 />
      <Group106 />
      <Group108 />
      <Group110 />
    </div>
  );
}

function MaskGroup10() {
  return (
    <div className="absolute contents inset-[45.4%_17.84%_10.83%_46.64%]" data-name="Mask Group">
      <Group111 />
    </div>
  );
}

function Group113() {
  return (
    <div className="[mask-clip:no-clip,_no-clip,_no-clip] [mask-composite:intersect,_intersect,_intersect] [mask-mode:alpha,_alpha,_alpha] [mask-repeat:no-repeat,_no-repeat,_no-repeat] mask-position-[-44.867px,_-44.866px,_-29.52px_-59.415px,_-59.415px,_-17.622px] mask-size-[135.167px_101.375px,_135.167px_101.375px,_69.064px_66.234px] relative size-full" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}'), url('${imgGroup4}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6">
        <g id="Group">
          <path d={svgPaths.p20a5f200} fill="var(--fill-0, #D9D9D9)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group114() {
  return (
    <div className="absolute contents inset-[58.61%_59.38%_35.31%_33.2%]" data-name="Group">
      <div className="absolute flex inset-[58.61%_59.38%_35.31%_33.2%] items-center justify-center">
        <div className="flex-none h-[5.843px] rotate-[1.885deg] skew-x-[359.859deg] w-[9.836px]">
          <Group113 />
        </div>
      </div>
    </div>
  );
}

function Group115() {
  return (
    <div className="[mask-clip:no-clip,_no-clip,_no-clip] [mask-composite:intersect,_intersect,_intersect] [mask-mode:alpha,_alpha,_alpha] [mask-repeat:no-repeat,_no-repeat,_no-repeat] mask-position-[-36.176px,_-36.174px,_-20.828px_-61.153px,_-61.153px,_-19.359px] mask-size-[135.167px_101.375px,_135.167px_101.375px,_69.064px_66.234px] relative size-full" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}'), url('${imgGroup4}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 31">
        <g id="Group">
          <path d={svgPaths.p23463a00} fill="var(--fill-0, #CD7900)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group116() {
  return (
    <div className="absolute contents inset-[60.32%_52.19%_8.35%_26.77%]" data-name="Group">
      <div className="absolute flex inset-[60.32%_52.19%_8.36%_26.77%] items-center justify-center">
        <div className="flex-none h-[30.871px] rotate-[1.885deg] skew-x-[359.858deg] w-[27.373px]">
          <Group115 />
        </div>
      </div>
    </div>
  );
}

function Group117() {
  return (
    <div className="absolute contents inset-[58.35%_52.13%_8.35%_26.77%]" data-name="Group">
      <Group114 />
      <Group116 />
    </div>
  );
}

function MaskGroup11() {
  return (
    <div className="absolute contents inset-[41.22%_37.55%_-6.57%_11.36%]" data-name="Mask Group">
      <Group117 />
    </div>
  );
}

function Group118() {
  return (
    <div className="[mask-clip:no-clip,_no-clip] [mask-composite:intersect,_intersect] [mask-mode:alpha,_alpha] [mask-repeat:no-repeat,_no-repeat] mask-position-[-27.866px,_-27.865px_-49.645px,_-49.645px] mask-size-[135.167px_101.375px,_135.167px_101.375px] relative size-full" data-name="Group" style={{ maskImage: `url('${imgGroup}'), url('${imgGroup1}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 34">
        <g id="Group">
          <path d={svgPaths.p1544a680} fill="var(--fill-0, #58CC02)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group119() {
  return (
    <div className="absolute contents inset-[48.97%_63%_17.87%_20.62%]" data-name="Group">
      <div className="absolute flex inset-[48.97%_63%_17.88%_20.62%] items-center justify-center">
        <div className="flex-none h-[33.249px] rotate-[0.971deg] skew-x-[359.942deg] w-[21.549px]">
          <Group118 />
        </div>
      </div>
    </div>
  );
}

function Group120() {
  return (
    <div className="absolute contents inset-[2.27%_15.63%_-6.57%_11.36%]" data-name="Group">
      <Group7 />
      <Group9 />
      <Group13 />
      <Group15 />
      <Group17 />
      <Group19 />
      <Group21 />
      <MaskGroup9 />
      <MaskGroup10 />
      <MaskGroup11 />
      <Group119 />
    </div>
  );
}

function MaskGroup12() {
  return (
    <div className="absolute contents inset-0" data-name="Mask Group">
      <Group120 />
    </div>
  );
}

function Group121() {
  return (
    <div className="absolute contents inset-0" data-name="Group">
      {[...Array(4).keys()].map((_, i) => (
        <MaskGroup key={i} />
      ))}
      <MaskGroup12 />
    </div>
  );
}

function MaskGroup13() {
  return (
    <div className="absolute contents inset-0" data-name="Mask Group">
      <Group121 />
    </div>
  );
}

function Frame() {
  return (
    <div className="absolute h-[101.375px] left-[9.92px] overflow-clip top-[5.63px] w-[135.167px]" data-name="Frame">
      <MaskGroup13 />
    </div>
  );
}

function Talk() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] items-start left-[130.37px] top-[20px] w-[222.627px]" data-name="Talk">
      <div className="h-[83px] relative shrink-0 w-[222.627px]" data-name="Union">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 223 83">
          <path d={svgPaths.p1944cc80} id="Union" stroke="var(--stroke-0, #E7E5E5)" strokeWidth="2" />
        </svg>
      </div>
      <div className="absolute flex flex-col font-['Nunito:SemiBold',_sans-serif] font-semibold h-[59px] justify-center leading-[0] left-[32px] text-[#4b4b4b] text-[18px] top-[41.5px] translate-y-[-50%] w-[173px]">
        <p className="leading-[25px]">What would you like to learn?</p>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="h-[114px] relative shrink-0 w-full" data-name="Frame">
      <Frame />
      <Talk />
    </div>
  );
}

function DuoVoice() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-[390px]" data-name="Duo voice">
      <Frame3 />
    </div>
  );
}

function Seperator() {
  return (
    <div className="box-border content-stretch flex items-center justify-center px-0 py-[8px] relative shrink-0 w-[390px]" data-name="Seperator">
      <div className="basis-0 grow h-0 min-h-px min-w-px relative shrink-0">
        <div className="absolute bottom-0 left-0 right-0 top-[-2px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 195 2">
            <line id="Line 19" stroke="var(--stroke-0, #E7E5E5)" strokeWidth="2" x2="195" y1="1" y2="1" />
          </svg>
        </div>
      </div>
      <div className="basis-0 grow h-0 min-h-px min-w-px relative shrink-0">
        <div className="absolute bottom-0 left-0 right-0 top-[-2px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 195 2">
            <line id="Line 19" stroke="var(--stroke-0, #E7E5E5)" strokeWidth="2" x2="195" y1="1" y2="1" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame2147223472() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[10px] items-center px-[16px] py-[10px] relative w-full">
          <div className="flex flex-col font-['Nunito:Black',_sans-serif] font-black justify-center leading-[0] relative shrink-0 text-[#4b4b4b] text-[18px] text-nowrap">
            <p className="leading-[28px] whitespace-pre">For English speakers</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Image() {
  return (
    <div className="h-[38px] relative rounded-[8px] shrink-0 w-[46px]" data-name="image">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[8px] size-full" src={imgImage} />
    </div>
  );
}

function Frame1000005922() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[2px] grow items-start justify-center min-h-px min-w-px relative shrink-0">
      <div className="flex flex-col font-['Nunito:Black',_sans-serif] font-black justify-center leading-[0] relative shrink-0 text-[#4b4b4b] text-[18px] text-nowrap">
        <p className="leading-[28px] whitespace-pre">Spanish</p>
      </div>
    </div>
  );
}

function Frame1000005923() {
  return (
    <div className="basis-0 bg-white grow min-h-px min-w-px relative rounded-[12px] shrink-0">
      <div aria-hidden="true" className="absolute border-2 border-[#ebebeb] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_2px_0px_0px_#ebebeb]" />
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[14px] items-center px-[14px] py-[8px] relative w-full">
          <Image />
          <Frame1000005922 />
        </div>
      </div>
    </div>
  );
}

function ListItems() {
  return (
    <div className="relative shrink-0 w-full" data-name="List items">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[8px] items-center px-[16px] py-[6px] relative w-full">
          <Frame1000005923 />
        </div>
      </div>
    </div>
  );
}

function Image1() {
  return (
    <div className="h-[38px] relative rounded-[8px] shrink-0 w-[46px]" data-name="image">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[8px]">
        <img alt="" className="absolute h-[79.17%] left-[8.7%] max-w-none top-[9.85%] w-[84.78%]" src={imgImage1} />
      </div>
    </div>
  );
}

function Frame1000005924() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[2px] grow items-start justify-center min-h-px min-w-px relative shrink-0">
      <div className="flex flex-col font-['Nunito:Black',_sans-serif] font-black justify-center leading-[0] relative shrink-0 text-[#1cb0f6] text-[18px] text-nowrap">
        <p className="leading-[28px] whitespace-pre">French</p>
      </div>
    </div>
  );
}

function Frame1000005925() {
  return (
    <div className="basis-0 bg-[#d2effd] grow min-h-px min-w-px relative rounded-[12px] shrink-0">
      <div aria-hidden="true" className="absolute border-2 border-[#77d0fa] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_2px_0px_0px_#77d0fa]" />
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[14px] items-center px-[14px] py-[8px] relative w-full">
          <Image1 />
          <Frame1000005924 />
        </div>
      </div>
    </div>
  );
}

function ListItems1() {
  return (
    <div className="relative shrink-0 w-full" data-name="List items">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex gap-[8px] items-center px-[16px] py-[6px] relative w-full">
          <Frame1000005925 />
        </div>
      </div>
    </div>
  );
}

function Image2() {
  return (
    <div className="h-[38px] relative rounded-[8px] shrink-0 w-[46px]" data-name="image">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[8px]">
        <img alt="" className="absolute h-[78.42%] left-[9.5%] max-w-none top-[10.79%] w-[83.98%]" src={imgImage2} />
      </div>
    </div>
  );
}

function Frame1000005926() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[2px] grow items-start justify-center min-h-px min-w-px relative shrink-0">
      <div className="flex flex-col font-['Nunito:Black',_sans-serif] font-black justify-center leading-[0] relative shrink-0 text-[#4b4b4b] text-[18px] text-nowrap">
        <p className="leading-[28px] whitespace-pre">Spanish</p>
      </div>
    </div>
  );
}

function Frame1000005927() {
  return (
    <div className="basis-0 bg-white grow min-h-px min-w-px relative rounded-[12px] shrink-0">
      <div aria-hidden="true" className="absolute border-2 border-[#ebebeb] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_2px_0px_0px_#ebebeb]" />
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[14px] items-center px-[14px] py-[8px] relative w-full">
          <Image2 />
          <Frame1000005926 />
        </div>
      </div>
    </div>
  );
}

function ListItems2() {
  return (
    <div className="relative shrink-0 w-full" data-name="List items">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[8px] items-center px-[16px] py-[6px] relative w-full">
          <Frame1000005927 />
        </div>
      </div>
    </div>
  );
}

function Image3() {
  return (
    <div className="h-[38px] relative rounded-[8px] shrink-0 w-[46px]" data-name="image">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[8px]">
        <img alt="" className="absolute h-[80.45%] left-[7.33%] max-w-none top-[9.77%] w-[86.15%]" src={imgImage3} />
      </div>
    </div>
  );
}

function Frame1000005928() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[2px] grow items-start justify-center min-h-px min-w-px relative shrink-0">
      <div className="flex flex-col font-['Nunito:Black',_sans-serif] font-black justify-center leading-[0] relative shrink-0 text-[#4b4b4b] text-[18px] text-nowrap">
        <p className="leading-[28px] whitespace-pre">Spanish</p>
      </div>
    </div>
  );
}

function Frame1000005929() {
  return (
    <div className="basis-0 bg-white grow min-h-px min-w-px relative rounded-[12px] shrink-0">
      <div aria-hidden="true" className="absolute border-2 border-[#ebebeb] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_2px_0px_0px_#ebebeb]" />
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[14px] items-center px-[14px] py-[8px] relative w-full">
          <Image3 />
          <Frame1000005928 />
        </div>
      </div>
    </div>
  );
}

function ListItems3() {
  return (
    <div className="relative shrink-0 w-full" data-name="List items">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[8px] items-center px-[16px] py-[6px] relative w-full">
          <Frame1000005929 />
        </div>
      </div>
    </div>
  );
}

function Image4() {
  return (
    <div className="h-[38px] relative rounded-[8px] shrink-0 w-[46px]" data-name="image">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[8px] size-full" src={imgImage4} />
    </div>
  );
}

function Frame1000005930() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[2px] grow items-start justify-center min-h-px min-w-px relative shrink-0">
      <div className="flex flex-col font-['Nunito:Black',_sans-serif] font-black justify-center leading-[0] relative shrink-0 text-[#4b4b4b] text-[18px] text-nowrap">
        <p className="leading-[28px] whitespace-pre">Spanish</p>
      </div>
    </div>
  );
}

function Frame1000005931() {
  return (
    <div className="basis-0 bg-white grow min-h-px min-w-px relative rounded-[12px] shrink-0">
      <div aria-hidden="true" className="absolute border-2 border-[#ebebeb] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_2px_0px_0px_#ebebeb]" />
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[14px] items-center px-[14px] py-[8px] relative w-full">
          <Image4 />
          <Frame1000005930 />
        </div>
      </div>
    </div>
  );
}

function ListItems4() {
  return (
    <div className="relative shrink-0 w-full" data-name="List items">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[8px] items-center px-[16px] py-[6px] relative w-full">
          <Frame1000005931 />
        </div>
      </div>
    </div>
  );
}

function Image5() {
  return (
    <div className="h-[38px] relative rounded-[8px] shrink-0 w-[46px]" data-name="image">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[8px] size-full" src={imgImage5} />
    </div>
  );
}

function Frame1000005932() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[2px] grow items-start justify-center min-h-px min-w-px relative shrink-0">
      <div className="flex flex-col font-['Nunito:Black',_sans-serif] font-black justify-center leading-[0] relative shrink-0 text-[#4b4b4b] text-[18px] text-nowrap">
        <p className="leading-[28px] whitespace-pre">Spanish</p>
      </div>
    </div>
  );
}

function Frame1000005933() {
  return (
    <div className="basis-0 bg-white grow min-h-px min-w-px relative rounded-[12px] shrink-0">
      <div aria-hidden="true" className="absolute border-2 border-[#ebebeb] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_2px_0px_0px_#ebebeb]" />
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[14px] items-center px-[14px] py-[8px] relative w-full">
          <Image5 />
          <Frame1000005932 />
        </div>
      </div>
    </div>
  );
}

function ListItems5() {
  return (
    <div className="relative shrink-0 w-full" data-name="List items">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[8px] items-center px-[16px] py-[6px] relative w-full">
          <Frame1000005933 />
        </div>
      </div>
    </div>
  );
}

function Image6() {
  return (
    <div className="h-[38px] relative rounded-[8px] shrink-0 w-[46px]" data-name="image">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[8px] size-full" src={imgImage6} />
    </div>
  );
}

function Frame1000005934() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[2px] grow items-start justify-center min-h-px min-w-px relative shrink-0">
      <div className="flex flex-col font-['Nunito:Black',_sans-serif] font-black justify-center leading-[0] relative shrink-0 text-[#4b4b4b] text-[18px] text-nowrap">
        <p className="leading-[28px] whitespace-pre">Spanish</p>
      </div>
    </div>
  );
}

function Frame1000005935() {
  return (
    <div className="basis-0 bg-white grow min-h-px min-w-px relative rounded-[12px] shrink-0">
      <div aria-hidden="true" className="absolute border-2 border-[#ebebeb] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_2px_0px_0px_#ebebeb]" />
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[14px] items-center px-[14px] py-[8px] relative w-full">
          <Image6 />
          <Frame1000005934 />
        </div>
      </div>
    </div>
  );
}

function ListItems6() {
  return (
    <div className="relative shrink-0 w-full" data-name="List items">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[8px] items-center px-[16px] py-[6px] relative w-full">
          <Frame1000005935 />
        </div>
      </div>
    </div>
  );
}

function Frame2147223470() {
  return (
    <div className="content-stretch flex flex-col gap-px items-start relative shrink-0 w-full">
      <ListItems />
      <ListItems1 />
      <ListItems2 />
      <ListItems3 />
      <ListItems4 />
      <ListItems5 />
      <ListItems6 />
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#58cc02] relative rounded-[12px] shrink-0 w-full" data-name="Button">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex gap-[8px] items-center justify-center px-[16px] py-[12px] relative w-full">
          <div className="[text-shadow:rgba(0,0,0,0.25)_0px_1px_14.5px] flex flex-col font-['Feather:Bold',_sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[15px] text-center text-nowrap text-white">
            <p className="leading-[19px] whitespace-pre">CONTINUE</p>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#58cc02] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_4px_0px_0px_#5aa703]" />
    </div>
  );
}

function ButtonLayout() {
  return (
    <div className="absolute bg-white bottom-0 box-border content-stretch flex flex-col gap-[12px] items-start justify-center left-0 overflow-clip pb-[24px] pt-[16px] px-[16px] w-[390px]" data-name="Button layout">
      <Button />
      <div className="absolute h-0 left-1/2 top-[2px] translate-x-[-50%] w-[500px]">
        <div className="absolute bottom-0 left-0 right-0 top-[-2px]" style={{ "--stroke-0": "rgba(235, 235, 235, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 500 2">
            <line id="Line 1" stroke="var(--stroke-0, #EBEBEB)" strokeWidth="2" x2="500" y1="1" y2="1" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function HomeIndicatorIPhone() {
  return (
    <div className="absolute bottom-0 h-[21px] left-0 w-[390px]" data-name="Home Indicator - iPhone">
      <div className="absolute bottom-[8px] flex h-[5px] items-center justify-center left-[calc(50%-0.5px)] translate-x-[-50%] w-[139px]">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <div className="bg-black h-[5px] rounded-[9999px] w-[139px]" data-name="Home Indicator" />
        </div>
      </div>
    </div>
  );
}

function Component6() {
  return (
    <div className="absolute bg-white box-border content-stretch flex flex-col h-[844px] items-start left-0 overflow-clip shadow-[-2px_3px_28.7px_-10px_rgba(0,0,0,0.25)] top-0 w-[390px]" data-name="6">
      <StatusBarIPhone />
      <TopNavBarProgress />
      <DuoVoice />
      <Seperator />
      <Frame2147223472 />
      <Frame2147223470 />
      <ButtonLayout />
      <HomeIndicatorIPhone />
    </div>
  );
}

export default function Tela() {
  return (
    <div className="relative size-full" data-name="Tela">
      <Component6 />
    </div>
  );
}