import svgPaths from "./svg-6dlf0ptesf";
import imgSmartiSmartiStudyIconCopy1 from "figma:asset/b696ff293aa226765ea39ee430e71ecb2ed7506b.png";

function Component() {
  return (
    <div className="bg-[#2d57a6] box-border content-stretch flex items-center justify-center px-[10px] py-[8px] relative rounded-[50px] shrink-0" data-name="כפתור מסך מלא">
      <p className="font-['FontAwesome:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[16px] text-nowrap text-white whitespace-pre"></p>
    </div>
  );
}

function Component1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start justify-center relative rounded-[50px] shrink-0 w-full" data-name="כפתור מסך מלא">
      <Component />
    </div>
  );
}

function NoText() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[8px] items-end p-[3px] relative shrink-0" data-name="no_text">
      <Component1 />
    </div>
  );
}

function Frame() {
  return (
    <div className="basis-0 content-stretch flex gap-[209px] grow h-full items-start justify-end min-h-px min-w-px relative shrink-0">
      <NoText />
    </div>
  );
}

function ContainerHeader1() {
  return (
    <div className="basis-0 bg-[#2d57a6] grow h-[56px] min-h-px min-w-[384px] relative rounded-tl-[16px] rounded-tr-[16px] shrink-0" data-name="Container_Header_2">
      <div className="flex flex-row items-center min-w-inherit size-full">
        <div className="box-border content-stretch flex gap-[8px] h-[56px] items-center min-w-inherit px-[16px] py-[8px] relative w-full">
          <p className="font-['Rubik:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[16px] text-nowrap text-white whitespace-pre">Smarti Study</p>
          <Frame />
        </div>
      </div>
    </div>
  );
}

function ContainerHeader() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full" data-name="Container_Header">
      <ContainerHeader1 />
    </div>
  );
}

function ConversationBoxStudent() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative rounded-bl-[16px] rounded-br-[16px] rounded-tl-[16px] shrink-0" data-name="conversation_box_student">
      <div className="flex flex-row justify-end size-full">
        <div className="box-border content-stretch flex gap-[8px] items-start justify-end pl-[48px] pr-[8px] py-[8px] relative w-full">
          <p className="basis-0 font-['Rubik:Regular',sans-serif] grow leading-[24px] min-h-px min-w-px not-italic relative shrink-0 text-[#182e58] text-[16px] text-right" dir="auto">
            היי, אני סמארטי סטאדי (סוכנת בינה מלאכותית) ואני אלווה אותך בתהליך הלמידה בקורס. אני שולטת בחומר ויכולה להסביר כל נושא, לפרש מושגים, לעזור בתרגול ולתת דוגמאות. 3 דברים אחרונים: כדי שאענה הכי טוב, כדאי לציין באיזה נושא נתמקד, בכל שלב אפשר להקליק על ריענון כדי להתחיל שיחה חדשה והשיחה איתי אנונימית, אז אפשר להרגיש חופשי...
          </p>
        </div>
      </div>
    </div>
  );
}

function BotIcon() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="bot_icon">
      <div className="relative shrink-0 size-[40px]" data-name="smarti_smarti_study_icon copy 1">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgSmartiSmartiStudyIconCopy1} />
      </div>
    </div>
  );
}

function StudentAnswer() {
  return (
    <div className="content-stretch flex gap-[8px] items-start justify-end relative shrink-0 w-[432px]" data-name="student_answer">
      <ConversationBoxStudent />
      <BotIcon />
    </div>
  );
}

function Group() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <g id="Group">
          <path d={svgPaths.p70cb200} fill="var(--fill-0, #B2DDFF)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function ConversationBoxBot() {
  return (
    <div className="bg-[#e7edf8] box-border content-stretch flex gap-[8px] items-start justify-end max-w-[280px] px-[16px] py-[12px] relative rounded-bl-[16px] rounded-br-[16px] rounded-tr-[16px] shrink-0" data-name="conversation_box_bot">
      <p className="basis-0 font-['Rubik:Regular',sans-serif] grow leading-[24px] min-h-px min-w-px not-italic relative shrink-0 text-[#182e58] text-[16px] text-right" dir="rtl">
        מה קורה בקורס שלי.
      </p>
    </div>
  );
}

function BotAnswer() {
  return (
    <div className="box-border content-stretch flex gap-[8px] items-start pl-0 pr-[64px] py-0 relative shrink-0 w-[432px]" data-name="bot_answer">
      <Group />
      <ConversationBoxBot />
    </div>
  );
}

function ConversationBoxStudent1() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative rounded-bl-[16px] rounded-br-[16px] rounded-tl-[16px] shrink-0" data-name="conversation_box_student">
      <div className="flex flex-row justify-end size-full">
        <div className="box-border content-stretch flex gap-[8px] items-start justify-end pl-[48px] pr-[8px] py-[8px] relative w-full">
          <p className="basis-0 font-['Rubik:Regular',sans-serif] grow leading-[24px] min-h-px min-w-px not-italic relative shrink-0 text-[#182e58] text-[16px] text-right" dir="rtl">
            תשובה קצרה
          </p>
        </div>
      </div>
    </div>
  );
}

function BotIcon1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="bot_icon">
      <div className="relative shrink-0 size-[40px]" data-name="smarti_smarti_study_icon copy 1">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgSmartiSmartiStudyIconCopy1} />
      </div>
    </div>
  );
}

function StudentAnswer1() {
  return (
    <div className="content-stretch flex gap-[8px] items-start justify-end relative shrink-0 w-[432px]" data-name="student_answer">
      <ConversationBoxStudent1 />
      <BotIcon1 />
    </div>
  );
}

function Group1() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <g id="Group">
          <path d={svgPaths.p70cb200} fill="var(--fill-0, #B2DDFF)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function ConversationBoxBot1() {
  return (
    <div className="bg-[#e7edf8] box-border content-stretch flex gap-[8px] items-start justify-end max-w-[280px] px-[16px] py-[12px] relative rounded-bl-[16px] rounded-br-[16px] rounded-tr-[16px] shrink-0" data-name="conversation_box_bot">
      <p className="basis-0 font-['Rubik:Regular',sans-serif] grow leading-[24px] min-h-px min-w-px not-italic relative shrink-0 text-[#182e58] text-[16px] text-right" dir="rtl">
        שדבשדבךשלךדמבלמשד שדשלךדמבלמשדשדבשדבךשלךדמבלמשד שדשלךדמבלמשדשדבשדבךשלךדמבלמשד שדשלךדמבלמשד
      </p>
    </div>
  );
}

function BotAnswer1() {
  return (
    <div className="box-border content-stretch flex gap-[8px] items-start pl-0 pr-[64px] py-0 relative shrink-0 w-[432px]" data-name="bot_answer">
      <Group1 />
      <ConversationBoxBot1 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="basis-0 bg-white grow min-h-px min-w-px relative shrink-0 w-full">
      <div className="flex flex-col items-end size-full">
        <div className="box-border content-stretch flex flex-col gap-[24px] items-end p-[16px] relative size-full">
          <StudentAnswer />
          <BotAnswer />
          <StudentAnswer1 />
          <BotAnswer1 />
        </div>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex gap-[24px] items-start justify-center relative shrink-0 w-full">
      <p className="basis-0 font-['Rubik:Regular',sans-serif] grow leading-[24px] min-h-px min-w-px not-italic relative self-stretch shrink-0 text-[16px] text-black text-right" dir="rtl">{`מה התשובה לשאלה הראשונה שנשאלה בקורס? ואיך זה בא לידי ביטוי מה התשובה לשאלה הראשונה שנשאלה בקורס? ואיך זה בא לידי ביטוימה התשובה לשאלה הראשונה שנשאלה בקורס? ואיך זה בא לידי `}</p>
    </div>
  );
}

function BtnPrimary() {
  return (
    <div className="bg-[#2d57a6] box-border content-stretch flex flex-col gap-[6px] h-[32px] items-start justify-center px-[12px] py-[6px] relative rounded-[22px] shrink-0" data-name="BTN_Primary">
      <p className="font-['FontAwesome:Regular',sans-serif] leading-[normal] min-w-full not-italic relative shrink-0 text-[0px] text-[16px] text-white w-[min-content]" dir="auto">
        <span>{` `}</span>
        <span className="font-['Rubik:Regular',sans-serif]">שליחה</span>
      </p>
    </div>
  );
}

function BtnSecondary() {
  return (
    <div className="bg-white box-border content-stretch flex flex-col gap-[8px] items-center justify-center pb-[7px] pt-[6px] px-[10px] relative rounded-[17px] shrink-0" data-name="BTN_Secondary_2">
      <p className="font-['FontAwesome:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#213f78] text-[16px] text-nowrap whitespace-pre" dir="auto">
        <span className="font-['Rubik:Regular',sans-serif]">איפוס שיחה</span>
        <span>{` `}</span>
      </p>
    </div>
  );
}

function BtnSecondary1() {
  return (
    <div className="bg-white box-border content-stretch flex flex-col gap-[8px] items-center justify-center pb-[7px] pt-[6px] px-[10px] relative rounded-[17px] shrink-0" data-name="BTN_Secondary_2">
      <p className="font-['FontAwesome:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#213f78] text-[16px] text-nowrap text-right whitespace-pre" dir="auto">
        <span className="font-['Rubik:Regular',sans-serif]">העתקה</span>
        <span>{` `}</span>
      </p>
    </div>
  );
}

function Frame4() {
  return (
    <div className="basis-0 content-stretch flex gap-[8px] grow items-start justify-end min-h-px min-w-px relative shrink-0">
      <BtnSecondary />
      <BtnSecondary1 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="box-border content-stretch flex items-center px-[16px] py-0 relative shrink-0 w-[432px]">
      <BtnPrimary />
      <Frame4 />
    </div>
  );
}

function TextBox() {
  return (
    <div className="bg-white relative rounded-[24px] shrink-0 w-full" data-name="Text_box">
      <div aria-hidden="true" className="absolute border border-[#e7edf8] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_2px_2px_0px_rgba(0,0,0,0.08)]" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[8px] items-center justify-center px-[24px] py-[16px] relative w-full">
          <Frame1 />
          <Frame5 />
        </div>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="bg-[#f3f6fc] relative rounded-bl-[16px] rounded-br-[16px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border-[#e7edf8] border-[1px_0px_0px] border-solid inset-0 pointer-events-none rounded-bl-[16px] rounded-br-[16px]" />
      <div className="flex flex-col items-center justify-end size-full">
        <div className="box-border content-stretch flex flex-col gap-[8px] items-center justify-end p-[16px] relative w-full">
          <TextBox />
        </div>
      </div>
    </div>
  );
}

export default function SmartiStudyClose() {
  return (
    <div className="content-stretch flex flex-col items-start relative size-full" data-name="Smarti Study close">
      <ContainerHeader />
      <Frame2 />
      <Frame3 />
    </div>
  );
}