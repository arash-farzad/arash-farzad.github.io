// توضیحات نمای بازشوندهٔ کتاب‌ها در صفحهٔ نخست
// Expanded book-view content for the homepage gallery.
//
// This file is NOT loaded with the page. The homepage fetches it only when a
// visitor moves towards the book gallery, opens a book, or after the page has
// finished loading and the browser is idle — so it never slows the first paint.
//
// Bibliographic details (title, author, translator, publisher, pages, cover)
// come from books.js; only the description lives here.
//
// ── Content structure ────────────────────────────────────────────────────────
// window.BOOK_DETAILS['<slug>'] = {
//   placeholder: true,            // shows the «متن موقت» marker; delete when the text is final
//   placeholderNote: '...',       // optional sentence shown beside the marker
//
//   ── Cropping (only the expanded view; gallery thumbnails always show the cover centred) ──
//   focus: '50% 30%',             // DESKTOP full-height panel: which part of the cover stays in
//                                 // view when the panel has to crop it.
//   mobile: {                     // PHONE wide banner under the header (about 390 × 115 px):
//     focus: '50% 60%',           //   the part of the cover to show.
//     zoom: 1                     //   optional, 1–3: enlarge around the focus point (1 = none).
//   },
//
//   How focus works: two percentages, horizontal then vertical. The point that far
//   across and down the cover is lined up with the same point of the panel.
//   '50% 0%' keeps the top of the cover, '50% 100%' the bottom, '50% 50%' the middle;
//   '0% 50%' keeps the left edge of the cover, '100% 50%' the right edge.
//   On a phone the banner shows only about a fifth of the cover's height, so the vertical
//   number does most of the work. Zoom above 1 crops tighter and needs a sharper image.
//   blocks: [ ...block objects, rendered in order... ]
// }
//
// Block types:
//   { type: 'p', text: '...' }                                   paragraph
//   { type: 'h', text: '...' }                                   short subheading
//   { type: 'quote', text: '...', cite: '...' }                  highlighted passage / quotation
//   { type: 'image', src: 'assets/...', width: 700, height: 720,
//     alt: '...', caption: '...' }                               photograph or illustration (lazy-loaded)
//   { type: 'youtube', id: 'VIDEO_ID', title: '...' }            YouTube video — only a thumbnail is shown
//                                                                until the visitor presses play
//   { type: 'instagram', url: 'https://www.instagram.com/p/…/',
//     caption: '...' }                                           Instagram post — Instagram's script loads
//                                                                only when the visitor asks for the post
// ─────────────────────────────────────────────────────────────────────────────

(function () {
  // Persian "lorem ipsum" filler, used only so the layout can be judged with
  // realistic line lengths. None of it is a description of any book.
  var L1 = 'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآن‌چنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می‌باشد.';
  var L2 = 'کتاب‌های زیادی در شصت و سه درصد گذشته، حال و آینده، شناخت فراوان جامعه و متخصصان را می‌طلبد، تا با نرم‌افزارها شناخت بیشتری را برای طراحان رایانه‌ای علی‌الخصوص طراحان خلاقی، و فرهنگ پیشرو در زبان فارسی ایجاد کرد.';
  var L3 = 'در این صورت می‌توان امید داشت که تمام و دشواری موجود در ارائهٔ راهکارها، و شرایط سخت تایپ به پایان رسد و زمان مورد نیاز شامل حروف‌چینی دستاوردهای اصلی، و جوابگوی سؤالات پیوستهٔ اهل دنیای موجود طراحی اساساً مورد استفاده قرار گیرد.';
  var L4 = 'طراحان خلاق و فرهنگ پیشرو در زبان فارسی با استفاده از متن ساختگی، پیش از آماده شدن نوشتهٔ اصلی، اندازهٔ ستون، فاصلهٔ سطرها، و آهنگ خواندن را می‌سنجند؛ و چاپگرها و متون بلکه روزنامه و مجله در ستون و سطر آن‌چنان که لازم است، برای شرایط فعلی تکنولوژی مورد نیاز به کار گرفته می‌شوند.';

  var SHORT_NOTE = 'توضیح این کتاب هنوز نوشته نشده است. متن زیر فقط برای نمایش چیدمان است.';

  function placeholderFor(focus, mobileFocus) {
    return {
      focus: focus,
      mobile: { focus: mobileFocus, zoom: 1 },
      placeholder: true,
      placeholderNote: SHORT_NOTE,
      blocks: [
        { type: 'p', text: L1 },
        { type: 'p', text: L2 }
      ]
    };
  }

  window.BOOK_DETAILS = {
    // ── Primary example ────────────────────────────────────────────────────
    // Same length and shape as the planned 300–500-word description, so
    // typography, spacing and scrolling can be evaluated. Replace every block
    // with the reviewed text, then delete `placeholder` and `placeholderNote`.
    'song-of-the-cell': {
      focus: '50% 30%',
      mobile: { focus: '50% 60%', zoom: 1 },   // the blue cell illustration
      // Final introduction (2026-12-19). Four paragraphs, text exactly as supplied.
      // Optional photographs go AFTER the paragraphs, e.g.
      //   { type: 'image', src: 'assets/...', width: 1200, height: 800, alt: '...', caption: '...' }
      blocks: [
        { type: 'p', text: "سام از سرطان مرد، بیماری‌ای که از سلول‌های بدن خودش شروع شده بود. امیلی از سرطان جان به در برد، به کمک سلول‌های ایمنی خودش که پزشک‌ها آنها را در آزمایشگاه تغییر داده بودند." },
        { type: 'p', text: "چطور ممکن است سلول‌های بدنمان هم دشمن جانمان باشند و هم نجات‌دهندهٔ آن؟" },
        { type: 'p', text: "«سرود سلول‌ها» داستان کشف جهانی است که درون بدن ما پنهان شده است. جهانی پر از موجودات کوچک زنده که قلب را به تپش درمی‌آورند، دیدن و به یاد آوردن را ممکن می‌کنند، با میکروب‌ها می‌جنگند و گاهی خودشان سرچشمهٔ بیماری می‌شوند." },
        { type: 'p', text: "در مغز ما، بعضی از این سلول‌ها مثل باغبان عمل می‌کنند: پیوندهای اضافی میان عصب‌ها را هرس می‌کنند. و این فقط یکی از ماجراهای کتاب است." }
      ]
    },

    'learning-from-experience': {
      focus: '50% 30%',
      mobile: { focus: '50% 44%', zoom: 1 },
      // Final introduction (2026-12-25). Text exactly as supplied.
      blocks: [
        { type: 'p', text: "شاید برای بیدار بودن هم لازم باشد بتوانیم رؤیا ببینیم." },
        { type: 'p', text: "از نظر ویلفرد بیون، رؤیا دیدن فقط کاری نیست که هنگام خواب انجام می‌دهیم. حتی وقتی بیداریم و با دوستی صحبت می‌کنیم، ذهنمان باید بتواند تجربه‌های عاطفی را هضم کند و آن‌ها را به چیزی تبدیل کند که بتوان درباره‌شان فکر کرد." },
        { type: 'p', text: "اما اگر این توانایی از کار بیفتد چه؟ اگر تجربه‌هایی داشته باشیم که نتوانیم هضمشان کنیم، احساساتی که نتوانیم درباره‌شان بیندیشیم و رویدادهایی که نتوانیم از آن‌ها چیزی بیاموزیم؟" },
        { type: 'p', text: "«یادگیری از تجربه» ما را به گوشه‌های کمتر شناخته‌شدهٔ روان می‌برد، جایی که بیون با تکیه بر تجربه‌های بالینی‌اش می‌کوشد رابطهٔ میان رؤیا، هشیاری، ناهشیاری و توانایی فکر کردن را از نو بفهمد." }
      ]
    },
    'grasshopper': {
      focus: '50% 45%',
      mobile: { focus: '50% 15%', zoom: 1 },
      // Final introduction (2026-12-25). Text exactly as supplied.
      blocks: [
        { type: 'p', text: "مورچه تمام تابستان کار کرد و برای زمستان آذوقه اندوخت. ملخک تمام تابستان بازی کرد. زمستان که رسید، مورچه زنده ماند و ملخک در آستانهٔ مرگ افتاد. پس حق با مورچه بود. یا شاید نه؟" },
        { type: 'p', text: "حالا شاگردان ملخک دورش جمع شده‌اند و حتی حاضرند غذایشان را با او قسمت کنند. اما ملخک کمکشان را نمی‌پذیرد. عجیب‌تر اینکه از زندگی‌ای که به بازی گذرانده هیچ پشیمان نیست. او هنوز هم معتقد است زندگی‌اش را درست گذرانده و شاید این مورچه‌ها بوده‌اند که چیزی را نفهمیده‌اند." },
        { type: 'p', text: "از دل این ماجرا، گفت‌وگوهایی پر از شوخی و جدل دربارهٔ بازی، کار و زندگی آرمانی شکل می‌گیرد. چرا برای بازی کردن، خودمان راه رسیدن به هدف را دشوارتر می‌کنیم؟ و اگر روزی دیگر مجبور نباشیم کار کنیم، زندگی‌مان را چگونه خواهیم گذراند؟" }
      ]
    },
    'puppets-masks': {
      focus: '50% 25%',
      mobile: { focus: '50% 47%', zoom: 1 },
      // Final introduction (2026-12-25). Text exactly as supplied.
      blocks: [
        { type: 'p', text: "روی صحنه، عروسکی بی‌جان شروع به حرکت می‌کند. ما خوب می‌دانیم که پشت آن انسانی پنهان شده، اما طولی نمی‌کشد که حضور او را فراموش می‌کنیم. حالا این عروسک است که می‌خندد، خشمگین می‌شود، می‌ترسد و گاهی حتی حرف‌هایی می‌زند که گفتنشان از زبان یک انسان دشوارتر است." },
        { type: 'p', text: "چه چیزی باعث می‌شود تکه‌ای چوب، پارچه یا کاغذ در برابر چشم ما جان بگیرد؟" },
        { type: 'p', text: "«عروسک، ماسک و اشیای نمایشی» ما را به جهان شگفت‌انگیز نمایش با اشیای بی‌جان می‌برد؛ از صورتک‌ها و عروسک‌های سنتی تا تجربه‌های جسورانهٔ هنرمندان معاصر. در این جهان، عروسک‌ها فقط برای سرگرم کردن کودکان نیستند. گاهی ابزار خیال‌پردازی‌اند، گاهی وسیله‌ای برای اعتراض سیاسی و گاهی راهی برای آزمودن مرز میان انسان و شیء، بازیگر و تماشاگر، و جان‌دار و بی‌جان." }
      ]
    },

    // ── Placeholders — replace when the descriptions are written ───────────
    'future-of-power': placeholderFor('60% 28%', '50% 78%'),
    'they-say-i-say': placeholderFor('55% 28%', '50% 63%'),
    'why-leaders-lie': placeholderFor('50% 40%', '50% 44%')
  };
})();
