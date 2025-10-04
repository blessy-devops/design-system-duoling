import svgPaths from "./svg-93r665lx8a";
import imgCaver from "figma:asset/61fd80011ee201d3b8e020c6438aeda692adef3f.png";
import imgImage from "figma:asset/ee5c08ee8043803edaa4c76bbb142a11d1959e74.png";
import imgBadgeBronzeBlank1 from "figma:asset/071beff713186d75189e54874b2e9c1c5b307396.png";
import { imgGroup } from "./svg-m04c1";

function FluentSettings28Regular() {
  return (
    <div className="relative shrink-0 size-[31px]" data-name="fluent:settings-28-regular">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31 31">
        <g id="fluent:settings-28-regular">
          <path d={svgPaths.p1258bf00} fill="var(--fill-0, #4F4A4E)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame824779() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0">
      <div className="flex flex-row items-center justify-end size-full">
        <div className="box-border content-stretch flex gap-[8px] items-center justify-end px-[6px] py-0 relative w-full">
          <FluentSettings28Regular />
        </div>
      </div>
    </div>
  );
}

function Caver() {
  return (
    <div className="h-[241px] relative shrink-0 w-full" data-name="Caver">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgCaver} />
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex h-[241px] items-start px-[12px] py-[54px] relative w-full">
          <Frame824779 />
        </div>
      </div>
    </div>
  );
}

function Name() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-name="Name">
      <div className="flex flex-col font-['Nunito:ExtraBold',_sans-serif] font-extrabold justify-center leading-[0] relative shrink-0 text-[#4b4b4b] text-[22px] text-nowrap">
        <p className="leading-[30px] whitespace-pre">Sam</p>
      </div>
    </div>
  );
}

function Frame1000005924() {
  return (
    <div className="content-stretch flex gap-[6px] items-center relative shrink-0 w-full">
      <div className="flex flex-col font-['Nunito:SemiBold',_sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[14px] text-neutral-500 text-nowrap">
        <p className="leading-[19px] whitespace-pre">@Sam315105</p>
      </div>
      <div className="h-[4px] relative shrink-0 w-[3px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3 4">
          <ellipse cx="1.5" cy="2" fill="var(--fill-0, #737373)" id="Ellipse 1" rx="1.5" ry="2" />
        </svg>
      </div>
      <div className="flex flex-col font-['Nunito:SemiBold',_sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[14px] text-neutral-500 text-nowrap">
        <p className="leading-[19px] whitespace-pre">Joint December 2024</p>
      </div>
    </div>
  );
}

function Name1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Name">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[6px] items-start px-[14px] py-0 relative w-full">
          <Name />
          <Frame1000005924 />
        </div>
      </div>
    </div>
  );
}

function Image() {
  return (
    <div className="h-[27px] relative rounded-[8px] shrink-0 w-[32px]" data-name="image">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[8px]">
        <img alt="" className="absolute h-[79.17%] left-[8.7%] max-w-none top-[9.85%] w-[84.78%]" src={imgImage} />
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[10px] items-center justify-center px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="frame">
      <div aria-hidden="true" className="absolute border border-[#e4e4e4] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-col font-['Feather:Bold',_sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#b0b0b0] text-[12px] text-center w-full">
        <p className="leading-[normal]">+5</p>
      </div>
    </div>
  );
}

function Frame1000005926() {
  return (
    <div className="content-stretch flex gap-[7px] items-center relative shrink-0 w-full">
      <Image />
      <Frame />
    </div>
  );
}

function Courses() {
  return (
    <div className="box-border content-stretch flex flex-col items-start justify-center pl-0 pr-[26px] py-0 relative shrink-0" data-name="courses">
      <div aria-hidden="true" className="absolute border-[0px_2px_0px_0px] border-neutral-200 border-solid inset-0 pointer-events-none" />
      <Frame1000005926 />
      <div className="flex flex-col font-['Nunito:SemiBold',_sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[15px] text-center text-neutral-500 w-[60px]">
        <p className="leading-[20px]">Courses</p>
      </div>
    </div>
  );
}

function Following() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pl-[20px] pr-[24px] py-0 relative shrink-0" data-name="following">
      <div aria-hidden="true" className="absolute border-[0px_2px_0px_0px] border-neutral-200 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Nunito:Black',_sans-serif] font-black justify-center leading-[0] relative shrink-0 text-[#4b4b4b] text-[20px] w-full">
        <p className="leading-[27px]">3</p>
      </div>
      <div className="flex flex-col font-['Nunito:SemiBold',_sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[15px] text-center text-neutral-500 w-full">
        <p className="leading-[20px]">Following</p>
      </div>
    </div>
  );
}

function Following1() {
  return (
    <div className="box-border content-stretch flex flex-col items-start leading-[0] pl-[20px] pr-[24px] py-0 relative shrink-0" data-name="following">
      <div className="flex flex-col font-['Nunito:Black',_sans-serif] font-black justify-center relative shrink-0 text-[#4b4b4b] text-[20px] w-full">
        <p className="leading-[27px]">2</p>
      </div>
      <div className="flex flex-col font-['Nunito:SemiBold',_sans-serif] font-semibold justify-center relative shrink-0 text-[15px] text-center text-neutral-500 w-full">
        <p className="leading-[20px]">Followers</p>
      </div>
    </div>
  );
}

function Details() {
  return (
    <div className="relative shrink-0 w-full" data-name="details">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[5px] items-center px-[14px] py-0 relative w-full">
          <Courses />
          <Following />
          <Following1 />
        </div>
      </div>
    </div>
  );
}

function SocialCards() {
  return (
    <div className="content-stretch flex flex-col gap-[14px] items-start relative shrink-0 w-[390px]" data-name="Social cards">
      <Caver />
      <Name1 />
      <Details />
    </div>
  );
}

function GridiconsUserAdd() {
  return (
    <div className="relative size-[24px]" data-name="gridicons:user-add">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="gridicons:user-add">
          <path d={svgPaths.p34b02300} fill="var(--fill-0, #1CB0F6)" id="Vector" />
          <path d={svgPaths.p32d3f300} fill="var(--fill-0, #1CB0F6)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Frame1000005925() {
  return (
    <div className="content-stretch flex gap-[6px] items-center relative shrink-0">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <GridiconsUserAdd />
        </div>
      </div>
      <div className="flex flex-col font-['Feather:Bold',_sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1cb0f6] text-[15px] text-center text-nowrap">
        <p className="leading-[19px] whitespace-pre">ADD FRIENDS</p>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="basis-0 bg-white grow h-full min-h-px min-w-px relative rounded-[12px] shrink-0" data-name="Button">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex gap-[8px] items-center justify-center px-[16px] py-[11px] relative size-full">
          <Frame1000005925 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-2 border-[#ebebeb] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_2px_0px_0px_#e5e5e5]" />
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-white relative rounded-[12px] shrink-0" data-name="Button">
      <div className="box-border content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[14px] py-[10px] relative rounded-[inherit]">
        <div className="h-[26px] relative shrink-0 w-[21.091px]" data-name="Vector">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 26">
            <path d={svgPaths.p38c10500} fill="var(--fill-0, #1CB0F6)" id="Vector" />
          </svg>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-2 border-[#ebebeb] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_2px_0px_0px_#e5e5e5]" />
    </div>
  );
}

function ButtonLayout() {
  return (
    <div className="box-border content-stretch flex gap-[12px] items-center overflow-clip p-[16px] relative shrink-0 w-[390px]" data-name="Button layout">
      <div className="basis-0 flex flex-row grow items-center self-stretch shrink-0">
        <Button />
      </div>
      <Button1 />
    </div>
  );
}

function Frame1000005927() {
  return (
    <div className="content-stretch flex flex-col font-['Nunito:ExtraBold',_sans-serif] font-extrabold gap-[4px] items-start leading-[0] relative shrink-0 w-[188px]">
      <div className="flex flex-col justify-center relative shrink-0 text-[#474b4f] text-[20px] w-[188px]">
        <p className="leading-[24px]">Finish your profile!</p>
      </div>
      <div className="flex flex-col justify-center min-w-full relative shrink-0 text-[#74787b] text-[14px] w-[min-content]">
        <p className="leading-[20px]">1 STEP LEFT</p>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div className="bg-[#1cb0f7] relative rounded-[12px] shadow-[0px_4px_0px_0px_#1898d8] shrink-0 w-full" data-name="Button">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex gap-[8px] items-center justify-center px-[16px] py-[12px] relative w-full">
          <div className="[text-shadow:rgba(0,0,0,0.25)_0px_1px_14.5px] flex flex-col font-['Feather:Bold',_sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[15px] text-center text-nowrap text-white">
            <p className="leading-[19px] whitespace-pre">COMPLETE PROFILE</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute inset-[2.2%_0.13%_-5.46%_0.38%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-0.478px_-1.682px] mask-size-[126px_70.217px]" data-name="Group" style={{ maskImage: `url('${imgGroup}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 126 80">
        <g id="Group">
          <path d={svgPaths.p2aecff70} fill="var(--fill-0, #58CC02)" id="Vector" />
          <path d={svgPaths.p2a812800} fill="var(--fill-0, #58CC02)" id="Vector_2" />
          <path clipRule="evenodd" d={svgPaths.p259e6100} fill="var(--fill-0, #58CC02)" fillRule="evenodd" id="Vector_3" />
          <path clipRule="evenodd" d={svgPaths.p3fc9b900} fill="var(--fill-0, #58CC02)" fillRule="evenodd" id="Vector_4" />
          <path d={svgPaths.pd60b200} fill="var(--fill-0, #89E219)" id="Vector_5" />
          <path clipRule="evenodd" d={svgPaths.p1c429c80} fill="var(--fill-0, #89E219)" fillRule="evenodd" id="Vector_6" />
          <path clipRule="evenodd" d={svgPaths.p3b91100} fill="var(--fill-0, #89E219)" fillRule="evenodd" id="Vector_7" />
          <path d={svgPaths.p2eb9a880} fill="var(--fill-0, #89E219)" id="Vector_8" />
          <path d={svgPaths.p16edbd80} fill="var(--fill-0, #89E219)" id="Vector_9" />
          <path d={svgPaths.pa60b800} fill="var(--fill-0, #89E219)" id="Vector_10" />
          <path d={svgPaths.p2de6fd00} fill="var(--fill-0, #89E219)" id="Vector_11" />
          <path clipRule="evenodd" d={svgPaths.p9a01c00} fill="var(--fill-0, #89E219)" fillRule="evenodd" id="Vector_12" />
          <path clipRule="evenodd" d={svgPaths.p1e200a80} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector_13" />
          <path clipRule="evenodd" d={svgPaths.p19610200} fill="var(--fill-0, #4B4B4B)" fillRule="evenodd" id="Vector_14" />
          <path clipRule="evenodd" d={svgPaths.pd1fb600} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector_15" />
          <path clipRule="evenodd" d={svgPaths.p9ad7700} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector_16" />
          <path clipRule="evenodd" d={svgPaths.p2bf73db0} fill="var(--fill-0, #4B4B4B)" fillRule="evenodd" id="Vector_17" />
          <path d={svgPaths.pc239500} fill="var(--fill-0, white)" id="Vector_18" />
          <path d={svgPaths.p3597d300} fill="var(--fill-0, #89E219)" id="Vector_19" />
          <path d={svgPaths.pf740500} fill="var(--fill-0, #89E219)" id="Vector_20" />
          <path clipRule="evenodd" d={svgPaths.p1e3b6700} fill="var(--fill-0, #F49000)" fillRule="evenodd" id="Vector_21" />
          <path clipRule="evenodd" d={svgPaths.p2f41b800} fill="var(--fill-0, #DC6A01)" fillRule="evenodd" id="Vector_22" />
          <path clipRule="evenodd" d={svgPaths.p188285c0} fill="var(--fill-0, #FFCAFF)" fillRule="evenodd" id="Vector_23" />
          <path d={svgPaths.p3356ef80} fill="var(--fill-0, #FFC200)" id="Vector_24" />
          <path d={svgPaths.p225d4300} fill="var(--fill-0, #FFDE00)" id="Vector_25" />
          <path d={svgPaths.p308b6500} fill="var(--fill-0, #FFA600)" id="Vector_26" />
          <path clipRule="evenodd" d={svgPaths.p1f48d080} fill="var(--fill-0, #FFC800)" fillRule="evenodd" id="Vector_27" />
          <path d={svgPaths.p127c2b00} fill="var(--fill-0, #FFC800)" id="Vector_28" />
          <path d={svgPaths.p32875c70} fill="var(--fill-0, #FFEB66)" id="Vector_29" />
          <path d={svgPaths.pae16b00} fill="var(--fill-0, #FFEB66)" id="Vector_30" />
          <path clipRule="evenodd" d={svgPaths.p15156300} fill="var(--fill-0, #58CC02)" fillRule="evenodd" id="Vector_31" />
        </g>
      </svg>
    </div>
  );
}

function MaskGroup() {
  return (
    <div className="absolute bottom-[8.47%] contents left-0 right-0 top-[0.01%]" data-name="Mask Group">
      <Group1 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute h-[76.72px] left-[214px] overflow-clip top-[14px] w-[126px]" data-name="Frame">
      <div className="absolute bottom-0 left-[0.44%] right-[86.67%] top-[87.59%]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 10">
          <path d={svgPaths.p215b4680} fill="var(--fill-0, #58CC02)" id="Vector" />
        </svg>
      </div>
      <MaskGroup />
    </div>
  );
}

function CompleteProfile() {
  return (
    <div className="bg-[#ddf4ff] box-border content-stretch flex flex-col gap-[12px] items-start overflow-clip pb-[22px] pt-[24px] px-[15px] relative rounded-[14px] shrink-0 w-[358px]" data-name="complete profile">
      <Frame1000005927 />
      <Button2 />
      <Frame1 />
    </div>
  );
}

function Icon() {
  return (
    <div className="h-[23px] relative shrink-0 w-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 23">
        <g id="Icon">
          <path d={svgPaths.pbfe7b72} fill="var(--fill-0, #FE9504)" id="Vector" />
          <path d={svgPaths.p1b3ee300} fill="var(--fill-0, #FFC901)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Frame1000005937() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-center justify-center relative shrink-0">
      <div className="flex flex-col font-['Nunito:ExtraBold',_sans-serif] font-extrabold justify-center leading-[0] relative shrink-0 text-[#3c3c3c] text-[16px] text-nowrap">
        <p className="leading-[15px] whitespace-pre">6</p>
      </div>
    </div>
  );
}

function Data() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Data">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[4px] items-start pb-0 pl-0 pr-[146px] pt-[4px] relative w-full">
          <Frame1000005937 />
          <div className="flex flex-col font-['Nunito:SemiBold',_sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#afafaf] text-[14px] text-nowrap">
            <p className="leading-[19px] whitespace-pre">Day streak</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Points() {
  return (
    <div className="bg-white h-full relative rounded-[16px] shrink-0 w-[174px]" data-name="Points">
      <div className="box-border content-stretch flex gap-[8px] h-full items-start overflow-clip px-[16px] py-[15px] relative rounded-[inherit] w-[174px]">
        <Icon />
        <Data />
      </div>
      <div aria-hidden="true" className="absolute border-2 border-[#ebebeb] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Icon1() {
  return (
    <div className="h-[22px] relative shrink-0 w-[16.14px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 22">
        <g id="Icon">
          <path clipRule="evenodd" d={svgPaths.p327c7600} fill="var(--fill-0, #FFD900)" fillRule="evenodd" id="Vector" />
          <path d={svgPaths.p33d78680} fill="var(--fill-0, #F7C100)" id="Vector_2" />
          <path d={svgPaths.p25b53480} fill="var(--fill-0, #FFEF8F)" id="Vector_3" />
        </g>
      </svg>
    </div>
  );
}

function Data1() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative self-stretch shrink-0" data-name="Data">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[6px] items-start leading-[0] pb-0 pl-0 pr-[150px] pt-[2px] relative size-full text-nowrap">
          <div className="flex flex-col font-['Nunito:ExtraBold',_sans-serif] font-extrabold justify-center relative shrink-0 text-[#3c3c3c] text-[16px]">
            <p className="leading-[15px] text-nowrap whitespace-pre">1525</p>
          </div>
          <div className="flex flex-col font-['Nunito:SemiBold',_sans-serif] font-semibold justify-center relative shrink-0 text-[#afafaf] text-[14px]">
            <p className="leading-[19px] text-nowrap whitespace-pre">Total XP</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Points1() {
  return (
    <div className="bg-white relative rounded-[16px] shrink-0 w-[174px]" data-name="Points">
      <div className="box-border content-stretch flex gap-[8px] items-start overflow-clip px-[16px] py-[15px] relative rounded-[inherit] w-[174px]">
        <Icon1 />
        <Data1 />
      </div>
      <div aria-hidden="true" className="absolute border-2 border-[#ebebeb] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Cards() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-name="cards">
      <div className="flex flex-row items-center self-stretch">
        <Points />
      </div>
      <Points1 />
    </div>
  );
}

function Frame2147223477() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
      {[...Array(2).keys()].map((_, i) => (
        <Cards key={i} />
      ))}
    </div>
  );
}

function Frame2147223478() {
  return (
    <div className="content-stretch flex flex-col gap-[13px] items-start relative shrink-0 w-[360px]">
      <div className="flex flex-col font-['Nunito:ExtraBold',_sans-serif] font-extrabold justify-center leading-[0] relative shrink-0 text-[#474b4f] text-[22.3px] w-full">
        <p className="leading-[24px]">Overview</p>
      </div>
      <Frame2147223477 />
    </div>
  );
}

function Frame2147223479() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-center relative shrink-0">
      <CompleteProfile />
      <Frame2147223478 />
    </div>
  );
}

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
    <div className="absolute h-[54px] left-0 top-0 w-[390px]" data-name="Status Bar - iPhone">
      <Time />
      <Levels />
    </div>
  );
}

function Image3Ou34() {
  return (
    <div className="relative shrink-0 size-[36px]" data-name="Image [_3OU34]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 36">
        <g id="Image [_3OU34]">
          <path d={svgPaths.p20b28100} fill="var(--fill-0, #FFC800)" id="Vector" />
          <path clipRule="evenodd" d={svgPaths.p1c34e540} fill="var(--fill-0, #945151)" fillRule="evenodd" id="Vector_2" opacity="0.5" />
          <path d={svgPaths.p2645f280} fill="var(--fill-0, #945151)" id="Vector_3" />
          <path d={svgPaths.p3f884900} fill="var(--fill-0, #FF4B4B)" id="Vector_4" />
        </g>
      </svg>
    </div>
  );
}

function Frame1000005938() {
  return (
    <div className="box-border content-stretch flex gap-[10px] items-center overflow-clip p-[4px] relative rounded-[10px] shrink-0">
      <Image3Ou34 />
    </div>
  );
}

function Image3Ou35() {
  return (
    <div className="relative shrink-0 size-[33px]" data-name="Image [_3OU34]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 33 33">
        <g id="Image [_3OU34]">
          <path d={svgPaths.p3eefce00} fill="var(--fill-0, #AA572A)" id="Vector" />
          <path clipRule="evenodd" d={svgPaths.p370dbc80} fill="var(--fill-0, #FFC800)" fillRule="evenodd" id="Vector_2" />
          <path d={svgPaths.p1c82bf00} fill="var(--fill-0, #FBE56D)" id="Vector_3" />
          <path d={svgPaths.p325c0570} fill="var(--fill-0, #FBE56D)" id="Vector_4" />
          <path d={svgPaths.p7d0bc00} fill="var(--fill-0, #FFC800)" id="Vector_5" />
          <path d={svgPaths.p2758ce00} fill="var(--fill-0, #CD7900)" id="Vector_6" />
        </g>
      </svg>
    </div>
  );
}

function Frame1000005939() {
  return (
    <div className="box-border content-stretch flex gap-[10px] items-center p-[2px] relative shrink-0">
      <Image3Ou35 />
    </div>
  );
}

function Icon4() {
  return (
    <div className="relative shrink-0 size-[42px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 42 42">
        <g id="Icon">
          <path d={svgPaths.p3bb1a300} id="Vector" stroke="var(--stroke-0, #AFAFAF)" strokeWidth="2.73913" />
          <path d={svgPaths.p243a1bf0} fill="var(--fill-0, #5ACD05)" id="Vector_2" />
          <path d={svgPaths.pbb64970} fill="var(--fill-0, #5ACD05)" id="Vector_3" />
          <path d={svgPaths.p2949f500} fill="var(--fill-0, #5ACD05)" id="Vector_4" />
          <path d={svgPaths.p1c625700} fill="var(--fill-0, #5ACD05)" id="Vector_5" />
          <path d={svgPaths.p51f600} fill="var(--fill-0, white)" id="Vector_6" opacity="0.3" />
          <path d={svgPaths.p1e7f1d80} fill="var(--fill-0, white)" id="Vector_7" opacity="0.3" />
          <path d={svgPaths.p326da480} fill="var(--fill-0, white)" id="Vector_8" opacity="0.3" />
          <path d={svgPaths.p24278280} fill="var(--fill-0, white)" id="Vector_9" opacity="0.3" />
        </g>
      </svg>
    </div>
  );
}

function Frame1000005940() {
  return (
    <div className="box-border content-stretch flex gap-[10px] items-center p-[2px] relative shrink-0">
      <Icon4 />
    </div>
  );
}

function Frame1000005942() {
  return (
    <div className="h-[34px] relative shrink-0 w-[31px]">
      <div className="absolute h-[32px] left-px top-[2px] w-[28px]" data-name="Badge_Bronze_Blank 1">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[93.75%] left-[1.67%] max-w-none top-[3.13%] w-[96.66%]" src={imgBadgeBronzeBlank1} />
        </div>
      </div>
    </div>
  );
}

function Frame1000005941() {
  return (
    <div className="box-border content-stretch flex gap-[10px] items-center p-[2px] relative shrink-0">
      <Frame1000005942 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p39df4200} fill="var(--fill-0, #9069CD)" fillRule="evenodd" id="Vector" />
          <path d={svgPaths.p3e068d00} fill="var(--fill-0, #F3AD6D)" id="Vector_2" />
          <path d={svgPaths.p29093400} fill="var(--fill-0, #F3AD6D)" id="Vector_3" />
          <path d={svgPaths.p26aeacc0} fill="var(--fill-0, #BF8034)" id="Vector_4" />
          <path d={svgPaths.p2a081200} fill="var(--fill-0, #BF8034)" id="Vector_5" />
          <path d={svgPaths.pf031000} fill="var(--fill-0, white)" id="Vector_6" />
          <path d={svgPaths.p2bc4d200} fill="var(--fill-0, #9069CD)" id="Vector_7" />
        </g>
      </svg>
    </div>
  );
}

function AutoLayoutHorizontal() {
  return (
    <div className="content-stretch flex items-start justify-center overflow-clip relative shrink-0 w-[32px]" data-name="Auto Layout Horizontal">
      <Frame2 />
    </div>
  );
}

function Frame1000005946() {
  return (
    <div className="bg-[#e1f4ff] box-border content-stretch flex gap-[10px] items-center p-[4px] relative rounded-[10px] shrink-0">
      <div aria-hidden="true" className="absolute border-2 border-[#91d7f6] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <AutoLayoutHorizontal />
    </div>
  );
}

function Icon5() {
  return (
    <div className="relative shrink-0 size-[34px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 34 34">
        <g id="Icon">
          <path d={svgPaths.p2979d370} fill="var(--fill-0, #CE82FF)" id="Vector" stroke="var(--stroke-0, #CE82FF)" strokeWidth="1.47826" />
          <path d={svgPaths.p12ade040} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p164ba180} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p1e0d9180} fill="var(--fill-0, white)" id="Vector_4" />
        </g>
      </svg>
    </div>
  );
}

function Frame1000005943() {
  return (
    <div className="box-border content-stretch flex gap-[10px] items-center p-[2px] relative shrink-0">
      <Icon5 />
    </div>
  );
}

function Frame1000005944() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame1000005938 />
      <Frame1000005939 />
      <Frame1000005940 />
      <Frame1000005941 />
      <Frame1000005946 />
      <Frame1000005943 />
    </div>
  );
}

function BottomNavBar() {
  return (
    <div className="absolute bg-white bottom-[21px] left-0 w-[390px]" data-name="Bottom nav bar">
      <div className="box-border content-stretch flex flex-col gap-[10px] items-start overflow-clip px-[12px] py-[11px] relative rounded-[inherit] w-[390px]">
        <Frame1000005944 />
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e3e6] border-[2px_0px_0px] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function HomeIndicatorIPhone() {
  return (
    <div className="absolute bg-white bottom-0 h-[21px] left-0 w-[390px]" data-name="Home Indicator - iPhone">
      <div className="absolute bottom-[8px] flex h-[5px] items-center justify-center left-[calc(50%-0.5px)] translate-x-[-50%] w-[139px]">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <div className="bg-black h-[5px] rounded-[9999px] w-[139px]" data-name="Home Indicator" />
        </div>
      </div>
    </div>
  );
}

function Component5() {
  return (
    <div className="absolute bg-white box-border content-stretch flex flex-col h-[844px] items-center left-0 overflow-clip shadow-[-2px_3px_28.7px_-10px_rgba(0,0,0,0.25)] top-0" data-name="5">
      <SocialCards />
      <ButtonLayout />
      <Frame2147223479 />
      <StatusBarIPhone />
      <BottomNavBar />
      <HomeIndicatorIPhone />
    </div>
  );
}

export default function TelaAccount() {
  return (
    <div className="relative size-full" data-name="Tela - account">
      <Component5 />
    </div>
  );
}