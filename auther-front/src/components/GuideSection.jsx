function GuideSection({ onRegisterClick, onBack }) {
  return (
    <section className="min-h-screen bg-[#fbfaf7] px-4 py-24" dir="rtl">
      <div className="mx-auto max-w-3xl">

        {/* Hero header */}
        <div className="text-center mb-12">
          <p className="text-sm font-black text-[#d8a42b] mb-2 tracking-widest">منبر 2026</p>
          <h1 className="text-4xl md:text-5xl font-black text-[#0f4357] mb-8">
            التسجيل والدليل الشامل
          </h1>
          <div className="flex justify-center gap-4 flex-wrap">
            <a
              href="#guide-content"
              className="border-2 border-[#2fa2c4] text-[#2fa2c4] px-8 py-3 rounded-full font-bold hover:bg-[#2fa2c4]/10 transition cursor-pointer"
            >
              الدليل الشامل والشروط
            </a>
            <button
              onClick={onRegisterClick}
              className="bg-[#d8a42b] text-white px-8 py-3 rounded-full font-bold hover:bg-[#c49322] transition cursor-pointer"
            >
              سجل الآن
            </button>
          </div>
        </div>

        {/* Sections */}
        <div id="guide-content" className="flex flex-col gap-6">

          {/* رؤيتنا */}
          <div className="bg-white rounded-[24px] border border-[#e9e0c7] p-7 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#2fa2c4] text-[#2fa2c4] shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h2 className="text-2xl font-black text-[#0f4357]">رؤيتنا</h2>
            </div>
            <p className="text-[#0f4357]/80 leading-loose text-base">
              تُطمح إلى تمكين جيل شاب من المتحدثين المؤثرين، ممن يمتلكون القدرة على إيصال أفكارهم بفعالية، والتعبير عن قضايا مجتمعهم عبر منصة تتجاوز رهبة الجمهور وتستثمر قوة الكلمة في بناء شخصية قيادية فلهمة.
            </p>
          </div>

          {/* لماذا منبر؟ */}
          <div className="bg-white rounded-[24px] border border-[#e9e0c7] p-7 shadow-sm">
            <div className="flex items-center gap-3 mb-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#d8a42b] text-[#d8a42b] shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m1.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h2 className="text-2xl font-black text-[#0f4357]">لماذا منبر؟</h2>
            </div>
            <ul className="space-y-3">
              {[
                "غياب منصات أمنة للشباب للتعبير الحر والتأثير الإيجابي.",
                "حاجة الشباب لصقل مهاراتهم الخطابية رغم امتلاكهم أفكارًا قوية.",
                "أهمية خلق بيئة تنافسية تكشف المواهب وتكسر حاجز الخوف.",
                "دعم التوجه الوطني نحو تمكين الشباب وإشراكهم في الحراك المجتمعي.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-[#0f4357]/80 leading-relaxed">
                  <span className="mt-1.5 h-2.5 w-2.5 rounded-full bg-[#d8a42b] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* الأثر المتوقع */}
          <div className="bg-white rounded-[24px] border border-[#e9e0c7] p-7 shadow-sm">
            <div className="flex items-center gap-3 mb-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#2fa2c4] text-[#2fa2c4] shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <h2 className="text-2xl font-black text-[#0f4357]">الأثر المتوقع</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                "اكتشاف مواهب جديدة في الخطابة والتأثير.",
                "تعزيز الثقة بالنفس لدى المشاركين.",
                "خلق نموذج ملهم لشباب المتحدثين في المجتمع.",
                "توسيع شبكة العلاقات بين الشباب والمؤسسات.",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 text-[#0f4357]/80 leading-relaxed">
                  <span className="mt-1.5 h-2.5 w-2.5 rounded-full bg-[#d8a42b] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* شروط التقديم */}
          <div className="bg-white rounded-[24px] border border-[#e9e0c7] p-7 shadow-sm">
            <div className="flex items-center gap-3 mb-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#2fa2c4] text-[#2fa2c4] shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
              </div>
              <h2 className="text-2xl font-black text-[#0f4357]">شروط التقديم ومتطلبات المشاركة</h2>
            </div>
            <ul className="space-y-4">
              {[
                "المسابقة مفتوحة لجميع طلبة الجامعات الأردنية أو حديثي التخرج (من كافة التخصصات والدرجات)، ويشترط إرفاق إثبات الهوية الجامعية.",
                "يجب ألا تتجاوز مدة الخطاب (7 دقائق) كحد أقصى، ولا يقل عن (4 دقائق).",
                "اختيار موضوع الخطاب بحرية، مع تجنب المواضيع ذات الطابع السياسي أو الديني أو البحثي، أو التي تتضمن خطاب كراهية أو عنصرية، وأن يكون ذو أثر مجتمعي أو فكري هادف.",
                "تقديم الخطاب بشكل فردي، حيث لا تُقبل المشاركات الجماعية، وأن يكون الخطاب من إعداد المتسابق نفسه دون اقتباس أو نقل مباشر.",
                "يُمنع تضمين أي محتوى مسيء أو متطرف، ويُشترط احترام القيم المجتمعية والأخلاقية.",
                "يتم تقييم المشاركات من قِبل لجنة تحكيم متخصصة وفق معايير واضحة (الأسلوب، الإلقاء، المحتوى، الأثر). (حذف القرارات نهائية وغير قابلة للطعن)",
                "بحق للجهة المنظمة تصوير المشاركات ونشرها عبر منصاتها الرسمية لأغراض إعلامية وترويجية دون أي حقوق مادية.",
                "أي تأخير في المواعيد المحددة يعتبر انسحاباً تلقائياً، وتعبئة النموذج تعني الموافقة الكاملة على الشروط.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-[#0f4357]/80 leading-relaxed list-none">
                  <span className="mt-0.5 shrink-0 text-[#2fa2c4]">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* ملاحظة هامة */}
          <div className="bg-[#d8a42b] rounded-[24px] p-7 text-center">
            <div className="flex justify-center mb-3 text-white opacity-90">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <p className="text-white font-black text-lg leading-relaxed">
              ملاحظة : ينتهي التسجيل يوم السبت 8/8/2026 الساعة العاشرة مساءً.
            </p>
          </div>

          {/* CTA */}
          <div className="text-center pt-2 pb-4">
            <button
              onClick={onRegisterClick}
              className="w-full max-w-xs mx-auto block bg-[#0f4357] text-white px-10 py-4 rounded-full font-black text-lg hover:bg-[#0d3849] transition cursor-pointer shadow-lg shadow-[#0f4357]/20"
            >
              ابدأ التسجيل الآن
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}

export default GuideSection;
