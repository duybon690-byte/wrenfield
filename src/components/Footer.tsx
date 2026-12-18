export function Footer() {
  return (
    <footer className="bg-[#16291e] pt-14 pb-10 text-[13px] text-[#94a698]">
      <div className="mx-auto w-full max-w-[1140px] px-7">
        <div className="mb-7 flex flex-col gap-[30px] border-b border-[#2a4232] pb-7 text-[15px] text-[#d7e0d8] min-[941px]:flex-row min-[941px]:items-start min-[941px]:justify-between">
          <p>
            <strong className="font-bold">Wrenfield Wealth Partners</strong>
          </p>
          <p>1660 Wynkoop Street, Suite 820 · Denver, CO 80202</p>
          <p>
            <a href="tel:+13035186642" className="text-inherit no-underline">
              (303) 518-6642
            </a>
          </p>
        </div>
        <p className="mb-3 max-w-[960px]">
          *Assets under advisement as of June 30, 2025. Wrenfield Wealth
          Partners, LLC is a registered investment adviser. Advisory services
          are only offered to clients or prospective clients where Wrenfield and
          its representatives are properly licensed or exempt from licensure.
        </p>
        <p className="mb-3 max-w-[960px]">
          The Playbook is provided for educational purposes only and is not a
          recommendation to buy or sell any security. Tax figures are subject to
          change; consult a qualified tax professional regarding your specific
          situation. Investing involves risk, including possible loss of
          principal.
        </p>
        <p className="max-w-[960px]">
          © 2026 Wrenfield Wealth Partners, LLC · Privacy Policy · Form CRS ·
          Form ADV
        </p>
      </div>
    </footer>
  );
}
