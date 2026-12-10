const products = {
  audio: {
    title: 'دوره‌ی آموزش سریع مکالمه عراقی',
    type: 'دوره آموزشی',
    image: 'assets/audio-pack.webp',
    lead: 'آموزش مکالمات مهم و کاربردی عراقی، بدون حاشیه و با تمرکز بر نیازهای واقعی روزمره.',
    description: 'در این دوره تمرکز اصلی روی مکالمات کاربردی است. متن هر درس به‌صورت PDF ارائه می‌شود و برای هر درس، فایل صوتی با تلفظ آهسته و سریع و توضیح کامل مکالمات در اختیار هنرجو قرار می‌گیرد.',
    price: '۱٬۵۰۰٬۰۰۰ تومان',
    oldPrice: '۳٬۰۰۰٬۰۰۰ تومان',
    priceNote: 'قیمت و شرایط نهایی را در صفحه خرید سایت اصلی بررسی کنید.',
    features: ['۱۲ ترم آموزشی', 'هر ترم شامل ۱۰ جلسه', 'فایل PDF متن درس‌ها', 'تلفظ صوتی آهسته و سریع', 'پشتیبانی آنلاین', 'دسترسی از سایت و پیام‌رسان ایتا'],
    contents: ['مکالمات مهم و روزمره', 'شرح و توضیح صوتی مکالمات', 'شخصی‌سازی مکالمات برای بانوان', 'تمرین شنیدن و تلفظ صحیح'],
    buyUrl: 'https://amozesheiraqi.com/product/آموزش-سریع-مکالمه-عراقی/'
  },
  grammar: {
    title: 'دوره جمله‌سازی و قواعد',
    type: 'دوره آموزشی',
    image: 'assets/grammar-course.webp',
    lead: 'دوره‌ای برای تقویت قدرت جمله‌سازی و یادگیری ساختارهای کاربردی لهجه عراقی.',
    description: 'این دوره با تمرکز بر فرمول‌های جمله‌سازی طراحی شده است تا بتوانید با درک کلمات و ساختار جمله، عبارت‌های موردنیاز خود را بسازید. محتوای دوره به‌صورت فایل‌های PDF و آموزش‌های صوتی ارائه می‌شود.',
    price: '۲٬۵۰۰٬۰۰۰ تومان',
    priceNote: 'قیمت درج‌شده در صفحه محصول سایت اصلی؛ جزئیات انتخاب ترم در همان صفحه نمایش داده می‌شود.',
    features: ['آموزش جمله‌سازی کاربردی', 'چهار ترم آموزشی طبق توضیحات دوره', '۱۰ جلسه در هر ترم', 'فایل‌های آموزشی PDF', 'تدریس‌های صوتی', 'پشتیبانی آنلاین و حل تمرین در ایتا'],
    contents: ['فرمول‌های طلایی جمله‌سازی', 'ساخت جمله‌های موردنیاز روزمره', 'شناخت ساختارهای کاربردی', 'تمرین و رفع اشکال'],
    buyUrl: 'https://amozesheiraqi.com/product/دوره-جمله-سازی-و-قواعد/'
  },
  teacher: {
    title: 'دومین دوره تربیت مدرس لهجه عراقی',
    type: 'دوره تخصصی',
    image: 'assets/teacher-course.webp',
    lead: 'دوره‌ای یک‌ساله برای یادگیری لهجه عراقی از پایه و آشنایی با مهارت‌های تدریس.',
    description: 'طبق معرفی آکادمی، این دوره از سطح پایه و بدون پیش‌نیاز آغاز می‌شود و در بستر سایت آکادمی و پیام‌رسان‌ها برگزار می‌شود. در صفحه اصلی دوره به پشتیبانی علمی و گروه کار و تمرین یک‌ساله اشاره شده است.',
    price: 'مشاهده شرایط ثبت‌نام',
    priceNote: 'قیمت و وضعیت فعلی ثبت‌نام در متن قابل مشاهده صفحه اصلی مشخص نشده است؛ از لینک زیر بررسی کنید.',
    features: ['مدت دوره: یک سال', 'شروع از صفر و بدون پیش‌نیاز', 'پشتیبانی علمی و رفع اشکال یک‌ساله', 'گروه چت صوتی، کار و تمرین', 'آموزش مکالمه به لهجه عراقی', 'آشنایی با مهارت‌های تدریس'],
    contents: ['مهارت صحبت کردن به لهجه عراقی', 'مهارت کانال‌داری و تدریس', 'کارگاه‌های عملی و تمرین', 'پشتیبانی و رفع اشکال'],
    buyLabel: 'بررسی شرایط در سایت اصلی',
    buyUrl: 'https://amozesheiraqi.com/product/modares2/'
  },
  halabikom: {
    title: 'بسته آموزشی هله بیکم',
    type: 'کتاب و بسته آموزشی',
    image: 'assets/holoobaykam.webp',
    lead: 'مجموعه‌ای آموزشی شامل پنج جلد کتاب تخصصی، فایل‌های صوتی و تدریس تصویری برای یادگیری لهجه عراقی از پایه.',
    description: 'بسته هله‌بیکم طبق توضیحات آکادمی، آموزش را از صفر و پایه آغاز می‌کند و موضوعاتی مانند مکالمات روزمره، قواعد کاربردی، جمله‌های پرکاربرد و صرف افعال را پوشش می‌دهد. این مجموعه همچنین شامل فایل‌های صوتی تلفظ دو سرعته و تدریس تصویری درس‌هاست.',
    price: '۶۵۴٬۰۰۰ تا ۳٬۰۵۲٬۰۰۰ تومان',
    priceNote: 'قیمت بسته کامل پنج‌جلدی در صفحه اصلی محصول ۵٬۸۰۰٬۰۰۰ تومان درج شده است؛ قیمت نهایی را پس از انتخاب گزینه بررسی کنید.',
    variantLabel: 'انتخاب جلد یا بسته',
    variants: ['جلد اول', 'جلد دوم و سوم', 'جلد چهارم', 'جلد پنجم', 'بسته کامل پنج‌جلدی'],
    variantNote: 'برای مشاهده قیمت هر انتخاب و تکمیل سفارش، وارد صفحه خرید سایت اصلی شوید.',
    features: ['پنج جلد کتاب تخصصی', 'صوت تلفظ آهسته و سریع', 'تدریس تصویری تمام درس‌ها', 'شروع آموزش از صفر و پایه', 'یک سال پشتیبانی آنلاین', 'دسترسی فایل‌های آموزشی پس از تسویه'],
    contents: ['جلد اول: قواعد کاربردی لهجه عراقی', 'جلد دوم و سوم: مکالمات و موضوعات اربعینی', 'جلد چهارم: مکالمات تخصصی و عمومی', 'جلد پنجم: واژه‌نامه ۱۲ هزار کلمه‌ای'],
    buyUrl: 'https://amozesheiraqi.com/product/halabikom/'
  }
};

const params = new URLSearchParams(location.search);
const product = products[params.get('id') || 'halabikom'];
const detail = document.querySelector('#productDetail');

if (!product) {
  detail.innerHTML = '<div class="detail-feedback">این محصول پیدا نشد. <a href="index.html">بازگشت به فهرست محصولات</a></div>';
} else {
  const setText = (selector, value) => {
    const element = document.querySelector(selector);
    if (element && value) element.textContent = value;
  };

  document.title = `${product.title} | آکادمی بلیغ`;
  setText('#breadcrumbTitle', product.title);
  setText('#productType', product.type);
  setText('#productTitle', product.title);
  setText('#productLead', product.lead);
  setText('#productPrice', product.price);
  setText('#priceNote', product.priceNote);
  setText('#productDescription', product.description);
  setText('#imageCaption', product.type);

  const image = document.querySelector('#productImage');
  image.src = product.image;
  image.alt = product.title;

  const oldPrice = document.querySelector('#oldPrice');
  if (product.oldPrice) {
    oldPrice.textContent = product.oldPrice;
    oldPrice.hidden = false;
  }

  const priceNote = document.querySelector('#priceNote');
  if (product.priceNote) priceNote.hidden = false;

  const variantArea = document.querySelector('#variantArea');
  if (product.variants?.length) {
    variantArea.hidden = false;
    setText('#variantLabel', product.variantLabel || 'انتخاب گزینه');
    setText('#variantNote', product.variantNote);
    const select = document.querySelector('#productVariant');
    select.innerHTML = '<option value="">انتخاب کنید</option>' + product.variants
      .map(item => `<option value="${item}">${item}</option>`).join('');
  }

  const purchaseLink = document.querySelector('#purchaseLink');
  purchaseLink.href = product.buyUrl;
  purchaseLink.textContent = product.buyLabel || 'ادامه خرید در سایت اصلی';
  const arrow = document.createElement('span');
  arrow.setAttribute('aria-hidden', 'true');
  arrow.textContent = '←';
  purchaseLink.append(arrow);

  document.querySelector('#featureGrid').innerHTML = product.features
    .map(item => `<div class="feature-item">${item}</div>`).join('');

  if (product.contents?.length) {
    document.querySelector('#contentsSection').hidden = false;
    document.querySelector('#contentsList').innerHTML = product.contents
      .map(item => `<li>${item}</li>`).join('');
  }
}
