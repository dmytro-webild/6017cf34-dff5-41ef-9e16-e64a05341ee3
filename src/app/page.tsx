"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardEight from '@/components/sections/feature/FeatureCardEight';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="small"
        sizing="medium"
        background="fluid"
        cardStyle="gradient-bordered"
        primaryButtonStyle="flat"
        secondaryButtonStyle="solid"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "خانه",
          id: "hero",
        },
        {
          name: "مجموعه ها",
          id: "products",
        },
        {
          name: "درباره ما",
          id: "about",
        },
        {
          name: "نظرات",
          id: "testimonials",
        },
        {
          name: "سوالات متداول",
          id: "faq",
        },
        {
          name: "تماس",
          id: "contact",
        },
      ]}
      logoSrc="http://img.b2bpic.net/free-photo/young-guy-white-tshirt-white-cap_185193-162764.jpg"
      logoAlt="Fama Logo"
      brandName="Fama"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboard
      background={{
        variant: "radial-gradient",
      }}
      title="شیک‌پوشی با فاما"
      description="جدیدترین ترندهای لباس را کشف کنید. هر سلیقه ای را پوشش می دهیم تا شما همیشه بهترین ظاهر را داشته باشید."
      tagAnimation="slide-up"
      buttons={[
        {
          text: "مشاهده مجموعه",
          href: "#products",
        },
        {
          text: "درباره ما",
          href: "#about",
        },
      ]}
      buttonAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/portrait-corporate-woman-looking-outside-window-her-office-smiling-with-confidence_1258-194662.jpg",
          alt: "Sarah Johnson",
        },
        {
          src: "http://img.b2bpic.net/free-photo/studio-portrait-stylish-sensual-male-with-hairstyle-casual-suit_613910-11054.jpg",
          alt: "Michael Chen",
        },
        {
          src: "http://img.b2bpic.net/free-photo/androgynous-avatar-non-binary-queer-person_23-2151100246.jpg",
          alt: "Emily Rodriguez",
        },
        {
          src: "http://img.b2bpic.net/free-photo/indian-young-businessman-standing-modern-office_231208-2588.jpg",
          alt: "David Kim",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-redhead-non-binary-person_23-2148760579.jpg",
          alt: "Jessica Lee",
        },
      ]}
      avatarText="+1000 مشتری راضی"
      imageSrc="http://img.b2bpic.net/free-photo/vertical-shot-suit-chair-shoes-briefcase_181624-10463.jpg"
      imageAlt="Fashion model wearing elegant Fama clothing"
      mediaAnimation="slide-up"
      marqueeItems={[
        {
          type: "text",
          text: "جدیدترین مد روز",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/portrait-corporate-woman-looking-outside-window-her-office-smiling-with-confidence_1258-194662.jpg",
          alt: "مدل شیک پوش",
        },
        {
          type: "text",
          text: "استایل های منحصر به فرد",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/studio-portrait-stylish-sensual-male-with-hairstyle-casual-suit_613910-11054.jpg",
          alt: "لباس لوکس",
        },
        {
          type: "text",
          text: "کیفیت تضمین شده",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="داستان فاما"
      description="فاما با عشق به مد و کیفیت شروع به کار کرد. هدف ما ارائه بهترین و بروزترین لباس هاست که زیبایی شما را تکمیل کند و استایلی منحصر به فرد به شما ببخشد."
      metrics={[
        {
          value: "10K+",
          title: "مشتریان شاد",
        },
        {
          value: "500+",
          title: "طرح های منحصر به فرد",
        },
        {
          value: "10",
          title: "سال تجربه",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/asian-woman-store-employee-arranging-new-designer-clothes-hangers_482257-118505.jpg"
      imageAlt="A fashion designer working on a dress in a studio"
      mediaAnimation="slide-up"
      metricsAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardEight
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "کیفیت برتر",
          description: "ما فقط از بهترین پارچه ها و متریال ها برای تولید لباس هایمان استفاده می کنیم تا دوام و راحتی را تضمین کنیم.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-detail-cozy-clothing-texture_23-2149409158.jpg",
          imageAlt: "High quality fabric close up",
        },
        {
          title: "استایل های منحصر به فرد",
          description: "طراحان ما همواره در حال پیگیری جدیدترین ترندهای جهانی هستند تا محصولاتی خاص و مد روز را برای شما خلق کنند.",
          imageSrc: "http://img.b2bpic.net/free-photo/trendy-colour-swatches-collage_23-2149901817.jpg",
          imageAlt: "Stylish clothes on a rack",
        },
        {
          title: "پشتیبانی عالی",
          description: "تیم پشتیبانی مشتری ما همیشه آماده است تا به سوالات شما پاسخ دهد و در هر مرحله از خرید شما را یاری کند.",
          imageSrc: "http://img.b2bpic.net/free-photo/joyful-young-bald-call-center-man-wearing-headset-sitting-desk-with-work-tools-doing-call-gesture-isolated-purple_141793-84101.jpg",
          imageAlt: "Friendly customer service agent",
        },
      ]}
      title="چرا فاما را انتخاب کنید؟"
      description="تعهد ما به کیفیت، استایل و رضایت مشتری تضمین می کند که تجربه خریدی بی نظیر و به یاد ماندنی داشته باشید."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          name: "پیراهن تابستانی",
          price: "۲.۰۰۰.۰۰۰تومان",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3F27XYpasJuO8sRIOkAbRuUYlMw/uploaded-1781261808251-43zidar4.jpg",
          imageAlt: "Summer dress",
        },
        {
          id: "2",
          name: "کت و شلوار رسمی",
          price: "۸,۰۰۰,۰۰۰ تومان",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-handsome-fashion-stylish-hipster-businessman-model-dressed-elegant-brown-suit-glasses-near-dark-wall_158538-11226.jpg",
          imageAlt: "Formal suit",
        },
        {
          id: "3",
          name: "هودی اسپرت",
          price: "۱,۸۰۰,۰۰۰ تومان",
          imageSrc: "http://img.b2bpic.net/free-photo/outdoor-shot-curly-haired-woman-wears-sunglasses-jacket-hoodie-checks-time-smartwatch-spends-free-time-walking-city-sunny-weather-uses-application-modern-lifestyle-concept_273609-60619.jpg",
          imageAlt: "Sport hoodie",
        },
        {
          id: "4",
          name: "پالتو زمستانی",
          price: "۴,۵۰۰,۰۰۰ تومان",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-sensual-blonde-girl-winter-jacket-fur-hood-standing-studio-isolated-dark-background_613910-19411.jpg",
          imageAlt: "Winter coat",
        },
        {
          id: "5",
          name: "لباس شب مجلسی",
          price: "۹,۲۰۰,۰۰۰ تومان",
          imageSrc: "http://img.b2bpic.net/free-photo/blond-girl-blue-suit-posing-near-artistic-wall_613910-14222.jpg",
          imageAlt: "Evening gown",
        },
        {
          id: "6",
          name: "لگ ورزشی",
          price: "۱,۲۰۰,۰۰۰ تومان",
          imageSrc: "http://img.b2bpic.net/free-photo/attractive-black-african-american-woman-sport-fitness-urban-outfit-rooftop-making-work-out-confident-curly-hair-style-athletic-body-strong-muscles_285396-10593.jpg",
          imageAlt: "Sport leggings",
        },
      ]}
      title="جدیدترین کالکشن ها"
      description="مجموعه ای از زیباترین و مد روزترین لباس ها را کاوش کنید که برای هر سلیقه و مناسبتی طراحی شده اند."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Vogue Fashion",
        "Harper's Bazaar",
        "Elle Magazine",
        "Fashion Week Daily",
        "GQ Style",
        "Luxury Trends",
        "Style Icon Awards",
      ]}
      title="همکاران و نشریات برجسته"
      description="فاما مورد اعتماد برترین نشریات مد و طراحان است و با افتخار در رسانه های معتبر به نمایش گذاشته شده."
      speed={40}
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwelve
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "سارا احمدی",
          imageSrc: "http://img.b2bpic.net/free-photo/cool-style-fashion-sense-trendy_53876-13863.jpg",
          imageAlt: "Sarah Ahmadi",
        },
        {
          id: "2",
          name: "علی حسینی",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-handsome-smiling-model-sexy-stylish-man-dressed-shirt-trousers-fashion-hipster-male-posing-near-grey-wall-studio-isolated_158538-26745.jpg",
          imageAlt: "Ali Hosseini",
        },
        {
          id: "3",
          name: "مریم کریمی",
          imageSrc: "http://img.b2bpic.net/free-photo/cheerful-lady-formal-wear-showing-peace-sign_197531-16827.jpg",
          imageAlt: "Maryam Karimi",
        },
        {
          id: "4",
          name: "رضا محمدی",
          imageSrc: "http://img.b2bpic.net/free-photo/african-american-bearded-man-wearing-checkered-shirt-holding-phone-looking-out-window_613910-21078.jpg",
          imageAlt: "Reza Mohammadi",
        },
        {
          id: "5",
          name: "زهرا نوروزی",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-clothes-shop-customer-taking-hanger-with-dress-from-rack-trying-woman-choosing-clothes-fashion-store-consumerism-retail-concept_74855-11761.jpg",
          imageAlt: "Zahra Norouzi",
        },
      ]}
      cardTitle="مشتریان ما چه می گویند"
      cardTag="رضایت شما افتخار ماست"
      cardAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "چگونه سفارش ثبت کنم؟",
          content: "برای ثبت سفارش، کافی است محصولات مورد نظر خود را به سبد خرید اضافه کرده و مراحل پرداخت را تکمیل نمایید.",
        },
        {
          id: "2",
          title: "روش های ارسال چیست؟",
          content: "ما از طریق پست پیشتاز و پیک اختصاصی (در تهران) سفارشات شما را ارسال می کنیم. مدت زمان ارسال بسته به مقصد متفاوت است.",
        },
        {
          id: "3",
          title: "آیا امکان بازگشت کالا وجود دارد؟",
          content: "بله، شما می توانید تا 7 روز پس از دریافت کالا، در صورت عدم استفاده و حفظ برچسب، آن را بازگردانید.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/medium-shot-women-repair-sale-shop_23-2150746317.jpg"
      imageAlt="Organized clothing rack in a boutique"
      mediaAnimation="slide-up"
      mediaPosition="right"
      title="سوالات متداول"
      description="پاسخ به سوالات شما در مورد خرید، ارسال و بازگشت کالا. اگر سوال دیگری داشتید، با ما تماس بگیرید."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      tag="تماس با ما"
      title="همیشه آماده کمک به شما"
      description="اگر سوالی دارید یا نیاز به کمک دارید، با تیم پشتیبانی ما تماس بگیرید. ما اینجا هستیم تا تجربه خریدی عالی برای شما فراهم کنیم."
      buttons={[
        {
          text: "ارسال پیام",
          href: "#",
        },
        {
          text: "با ما تماس بگیرید",
          href: "tel:+98211234567",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      logoSrc="http://img.b2bpic.net/free-photo/young-guy-white-tshirt-white-cap_185193-162764.jpg"
      logoAlt="Fama Logo"
      columns={[
        {
          items: [
            {
              label: "خانه",
              href: "#hero",
            },
            {
              label: "مجموعه ها",
              href: "#products",
            },
            {
              label: "درباره ما",
              href: "#about",
            },
          ],
        },
        {
          items: [
            {
              label: "نظرات مشتریان",
              href: "#testimonials",
            },
            {
              label: "سوالات متداول",
              href: "#faq",
            },
            {
              label: "تماس با ما",
              href: "#contact",
            },
          ],
        },
        {
          items: [
            {
              label: "حریم خصوصی",
              href: "#",
            },
            {
              label: "شرایط و ضوابط",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Fama"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
