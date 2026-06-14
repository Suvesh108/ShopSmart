import { Product, Address, SavedCard, SavedUPI, SupportTicket, Coupon } from "./types";

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "sonicpro-ultra-anc",
    name: "SonicPro Ultra Wireless Active Noise Cancelling Headphones",
    brand: "Aura Acoustics",
    category: "Over-Ear Headphones",
    categorySlug: "audio",
    slug: "sonicpro-ultra-anc",
    rating: 4.8,
    reviewCount: 1245,
    mrp: 399.0,
    price: 299.0,
    discountPercent: 25,
    description: "Experience acoustic perfection with Aura Acoustics' flagship SonicPro Ultra headphones. Engineered with advanced hybrid active noise cancelling technology, 40mm beryllium-coated dynamic drivers, and an ultra-lightweight magnesium alloy chassis. Enjoy up to 60 hours of play time, customizable soundstages, and crystal-clear high-definition voice amplification during calls.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAwPGfoStv1Npa06vt-aN1nhIQD8fcpCf2IyfS3pCygeq6VYlN-V3lm8w5HEZLAyGaCFkdlneutkOOl0MwwBFjQMFr89G8TyrOVc5aAiRSq0HdTOfkZUN4MBP59AKgoyqmOtssE_8zX3tFiyiLL85MKQfGlExbEsE8W4udQ2Um6CTObGPar9wjlzv1viBKwGxjl9pWA2sMFOMvdhG5HTV5rezK0slZ_ERRjtaDeuXhIabkiIpP7_xBn9dlljWM82-rEG9hpR60-ofJP",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAwPGfoStv1Npa06vt-aN1nhIQD8fcpCf2IyfS3pCygeq6VYlN-V3lm8w5HEZLAyGaCFkdlneutkOOl0MwwBFjQMFr89G8TyrOVc5aAiRSq0HdTOfkZUN4MBP59AKgoyqmOtssE_8zX3tFiyiLL85MKQfGlExbEsE8W4udQ2Um6CTObGPar9wjlzv1viBKwGxjl9pWA2sMFOMvdhG5HTV5rezK0slZ_ERRjtaDeuXhIabkiIpP7_xBn9dlljWM82-rEG9hpR60-ofJP",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD14q1FBop7q-otDtA0hebKPH5OYLDSg4MITRpjZ5ice6tJRb172vbgGgZ_2dwhik2FSYn0PzHNlGBWvgugPU67r1KsksA8w8bXHeB4XZ4xEqVuJJ-qFC3Px0T5mKWPu7GX3zfQKiaKhbRWm9JXTtcRQ7JgDX-r4VjhpqRSRxr8FzemeP5vLqH38Y7EH8ij7CCtZIzKgVPPWiNYvohT7UaoIddBWzgtgjm3wPW4dFRwM4nyCvZfw_XhqgRI5kfLuxPukP2wvbvt6FYn",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBsc60sL5p_isIbk1TpT6oJ181jFJxV4-Bso_dtBCAw2e5BgoipXOiy3m_uT7OZ8ctmCe3cC-V1LccgjenDHw5oQLx5T5hZyWEPser9SHc0lZC1s6n1RBdFwxm7OU6Axd6jNWkeBIIXyESS88EeOmi-w5TQC4JFPV7Pc50EIf-3cWAjlSFzs2UeQz-3_iF0FiiRoU7iWDCRY7QAUD0yC5rOrTJj0iRuXeLKDEZB5d0hbCaVd5GgoxdN48Tv1hukria1JyqLiTVtzNuc",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDLGMj9ZPZlVf1WRVykbk7rCYJWf2FX9ChqofgG3gZHotWDCUHI9X8gR0VB19xsd1OE7csw21Kz4XQuW34zdt6cLQOOwJvKtXvLI7wFqMqUqjaCmxvsYfK9eGaJrUqbjuiNuFYy-1icI4uc7M00BDVb1Y37aanX_zLwW0fvfCqIjBExlI_U9wsMfHL9PnSiSqZgN31t-3ovU7_9IyxZrWW-VY3OnLZ5qgWHJtrvAC8OP5gU4ulN0rj3i5A5MsM2RfxHnKHkmU9PPKd2"
    ],
    specs: {
      "Driver Diameter": "40mm Beryllium-coated",
      "Frequency Response": "5Hz - 40,000Hz",
      "Bluetooth Version": "5.3 (LE Audio Ready)",
      "Codecs Supported": "LDAC, AAC, SBC, aptX Adaptive",
      "Battery Life": "Up to 60 hours (ANC Off), 42 hours (ANC On)",
      "Charging Port": "USB Type-C (Fast Charge: 15 mins = 8 hours)"
    },
    inTheBox: [
      "SonicPro Ultra Wireless ANC Headphones",
      "Premium EVA Hard Travel Case",
      "3.5mm Gold-Plated Audio Cable (1.2m)",
      "USB Type-C Charging Cable (0.8m)",
      "Flight Adapter",
      "User Manual & Warranty Certification"
    ],
    warranty: "1 Year Limited Brand Warranty starting from date of invoice delivery",
    stock: 18,
    colors: [
      { name: "Matte Black", hex: "#1a1a1a" },
      { name: "Lunar White", hex: "#e5e7eb" },
      { name: "Midnight Blue", hex: "#2c3e50" }
    ],
    sizes: ["Standard", "Extra Cushion Pro"],
    configs: ["Acoustic Standard Edition", "High-Fidelity Studio Bundle (+ DAC)"],
    isBestseller: true
  },
  {
    id: "bose-qc-ultra",
    name: "QuietComfort Ultra Wireless Noise Cancelling Headphones",
    brand: "Bose",
    category: "Over-Ear Headphones",
    categorySlug: "audio",
    slug: "bose-qc-ultra",
    rating: 4.8,
    reviewCount: 948,
    mrp: 299.0,
    price: 249.0,
    discountPercent: 17,
    description: "QuietComfort Ultra Headset takes everything you love about Bose noise cancellation to the absolute summit. Featuring Bose CustomTune technology that customizes audio output according to your ear canal shapes, revolutionary spatialized audio streams, and ultra soft lambskin ear cushions that allow comfortable listening all day long.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDw4KxZwcfeBgzi8Kb2fTdWocMozFcpDGhQABfBzb2MKKu1S0lukAQm83Oi5iPROcU-9g2M68c5xJj96YqpeDPpI-ZCu7P4zmHR02EoxCB70mz1kALB1AdC5g8QXum8X9N2EjQ4maSbewlypqeMH3DtlGcdF10R4poUR3cu5-eMPWfmhIyjlCknDwkgiIkgUkCcS9StSI8Urs2FO4zf8AFuVrfdGIWWwxkJYdv2KtXcHz-Cu4LINTkOXQxFRJpx1HqeMZ-zGF3L7WPV",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDw4KxZwcfeBgzi8Kb2fTdWocMozFcpDGhQABfBzb2MKKu1S0lukAQm83Oi5iPROcU-9g2M68c5xJj96YqpeDPpI-ZCu7P4zmHR02EoxCB70mz1kALB1AdC5g8QXum8X9N2EjQ4maSbewlypqeMH3DtlGcdF10R4poUR3cu5-eMPWfmhIyjlCknDwkgiIkgUkCcS9StSI8Urs2FO4zf8AFuVrfdGIWWwxkJYdv2KtXcHz-Cu4LINTkOXQxFRJpx1HqeMZ-zGF3L7WPV"
    ],
    specs: {
      "Noise Isolation": "Bose CustomTune Active Ambient ANC",
      "Battery Life": "Up to 24 hours (ANC On)",
      "Weight": "250 grams"
    },
    inTheBox: [
      "Bose QuietComfort Headphones",
      "Carry Case",
      "Audio Cable",
      "USB Cable"
    ],
    warranty: "1 Year Bose Domestic Warranty",
    stock: 5,
    colors: [
      { name: "Triple Black", hex: "#0a0a0a" },
      { name: "White Smoke", hex: "#f5f5f7" }
    ],
    isBestseller: true
  },
  {
    id: "sony-wh1000xm4",
    name: "WH-1000XM4 Wireless Premium Noise Canceling",
    brand: "Sony",
    category: "Noise Cancelling",
    categorySlug: "audio",
    slug: "sony-wh1000xm4",
    rating: 4.2,
    reviewCount: 1684,
    mrp: 278.0,
    price: 278.0,
    discountPercent: 0,
    description: "Sony's intelligent noise cancelling headphones WH-1000XM4 features smart ambient noise suppression and real-time upscaling of compressed digital audio tracks via advanced Edge-AI, delivering standard-setting audio richness.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDlb8Jy5x1PpW16fmu-MjfZo6UU-nRI7XRuMXVpYYsj0NVNvfgwJKDTWRVXeb19byUQseMBv-ELW7w3Sx0Pv8gStwDj6hEXKBuxofkGUOF5niiyu9_EWrb5QG0pYPxqA3MADnpwvqs4GGV08f3PPuEN11CPl-hMt4ixEhtW0Ze_Ya2gaeq3CAv_4zRW7GNJ2WrWFpwmJEmKtY7zH4an9RqFX7lu5uyDNRxvKTvHPRo9-6W1jgsV_KrgtiFRCUjoQCMynVzdRyATOQqL",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDlb8Jy5x1PpW16fmu-MjfZo6UU-nRI7XRuMXVpYYsj0NVNvfgwJKDTWRVXeb19byUQseMBv-ELW7w3Sx0Pv8gStwDj6hEXKBuxofkGUOF5niiyu9_EWrb5QG0pYPxqA3MADnpwvqs4GGV08f3PPuEN11CPl-hMt4ixEhtW0Ze_Ya2gaeq3CAv_4zRW7GNJ2WrWFpwmJEmKtY7zH4an9RqFX7lu5uyDNRxvKTvHPRo9-6W1jgsV_KrgtiFRCUjoQCMynVzdRyATOQqL"
    ],
    specs: {
      "ANC Controller": "Sony HD Noise Cancelling Processor QN1",
      "Sensors": "Dual Ambient Noise Sensors",
      "Battery Life": "Up to 30 Hours"
    },
    inTheBox: [
      "Sony Headphones",
      "Travel Case",
      "Headphone Cable",
      "USB Charge Cable",
      "Plug Adapter for In-flight Use"
    ],
    warranty: "1 Year Sony India Warranty",
    stock: 24,
    colors: [
      { name: "Silver Grey", hex: "#cbd5e1" },
      { name: "Midnight Black", hex: "#111827" }
    ]
  },
  {
    id: "jbl-tune-710bt",
    name: "Tune 710BT Wireless Over-Ear Headphones",
    brand: "JBL",
    category: "Over-Ear Headphones",
    categorySlug: "audio",
    slug: "jbl-tune-710bt",
    rating: 4.5,
    reviewCount: 382,
    mrp: 99.95,
    price: 79.95,
    discountPercent: 20,
    description: "JBL Pure Bass Sound fuels the Tune 710BT over-ear headphones. Light, foldable design delivers maximum bass depth, dynamic acoustics, and up to 50 hours of wireless juice.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCFF7t2zXDPIdacsSolVxJWJ4ePwtdyztvVflh209Ro5FzQlblsNAnLpDW6H5n4lA5R4wuEnM_8U9V9f5Z6UB7oTXh-fcPIy2_qzV2yoGr3Jk84S99zt61BulQz-f0g-ODWzlrz0MUTL4L9q2S4QGivKk16C4wdrkOLg4YhG4u-MwcgL3tHN-5vmcdF2hpZt1_VAIQkgdSrYrwhKR56pwoClGkVCdhZx25Ouxy8LyaxVgU9b1nCylxs700FXWBBdGqbuZN2E1wgZKbi",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCFF7t2zXDPIdacsSolVxJWJ4ePwtdyztvVflh209Ro5FzQlblsNAnLpDW6H5n4lA5R4wuEnM_8U9V9f5Z6UB7oTXh-fcPIy2_qzV2yoGr3Jk84S99zt61BulQz-f0g-ODWzlrz0MUTL4L9q2S4QGivKk16C4wdrkOLg4YhG4u-MwcgL3tHN-5vmcdF2hpZt1_VAIQkgdSrYrwhKR56pwoClGkVCdhZx25Ouxy8LyaxVgU9b1nCylxs700FXWBBdGqbuZN2E1wgZKbi"
    ],
    specs: {
      "Bass Engine": "JBL Pure Bass Sound Technology",
      "Multipoint Connection": "Yes, seamless device handover",
      "Battery Life": "Up to 50 Hours"
    },
    inTheBox: [
      "JBL Tune 710BT",
      "USB Type-C Charging Cable",
      "Detachable Audio Cable",
      "Safety Sheet & Quick Start Guide"
    ],
    warranty: "1 Year JBL Warranty",
    stock: 12,
    colors: [
      { name: "Electric Blue", hex: "#2563eb" },
      { name: "Sleek Charcoal", hex: "#374151" }
    ],
    isSponsored: true
  },
  {
    id: "sennheiser-hd450",
    name: "HD 450BT Bluetooth 5.0 Wireless Headphone",
    brand: "Sennheiser",
    category: "Noise Cancelling",
    categorySlug: "audio",
    slug: "sennheiser-hd450",
    rating: 4.0,
    reviewCount: 521,
    mrp: 149.95,
    price: 149.95,
    discountPercent: 0,
    description: "Sennheiser HD 450BT premium closed-back wireless headset. Features active noise cancellation, high-quality audio codec support (AAC, aptX Low Latency), and magnificent 30-hour battery reservoir fits perfectly within modern lifestyles.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAhcM6im7PARM8L_wN_j4iiMli4Cvl4NABIYEehEGLC6kYO0tNhnNiU-anh5IOLoypaZ0bovg7mRS0wXWV4ZEXXwtyYZBF3zgNUM3f0t0Q0rR8oPJ2s0Tgh1c2BzkramY4cDdejfcMgv4YezRdUWYBKG_81kWnughBdo7dRBd7JhpYL4YMsJ-t_uCNdblo-Dd_Z1S375Y0GS5lo8DT6cxKxFkXuSthFKq24BxKKAVoShPXxstm4wdYnkCEuK4wss4p2sqc5W_pQNSeo",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAhcM6im7PARM8L_wN_j4iiMli4Cvl4NABIYEehEGLC6kYO0tNhnNiU-anh5IOLoypaZ0bovg7mRS0wXWV4ZEXXwtyYZBF3zgNUM3f0t0Q0rR8oPJ2s0Tgh1c2BzkramY4cDdejfcMgv4YezRdUWYBKG_81kWnughBdo7dRBd7JhpYL4YMsJ-t_uCNdblo-Dd_Z1S375Y0GS5lo8DT6cxKxFkXuSthFKq24BxKKAVoShPXxstm4wdYnkCEuK4wss4p2sqc5W_pQNSeo"
    ],
    specs: {
      "Frequency Range": "18Hz - 22,000Hz",
      "Bluetooth Version": "5.0",
      "Battery Limit": "30 Hours with ANC"
    },
    inTheBox: [
      "Sennheiser HD 450BT Headset",
      "Audio Cable",
      "USB-C Charging Cable",
      "Carry Case",
      "Safety Guide"
    ],
    warranty: "2 Years Sennheiser International Warranty",
    stock: 0, // out of stock
    colors: [
      { name: "Arctic White", hex: "#f9fafb" },
      { name: "Matte Black", hex: "#1f2937" }
    ]
  },
  {
    id: "audiotechnica-athm50x",
    name: "ATH-M50xBT2 Wireless Over-Ear Headphones",
    brand: "Audio-Technica",
    category: "Gaming Headsets",
    categorySlug: "audio",
    slug: "audiotechnica-athm50x",
    rating: 4.7,
    reviewCount: 412,
    mrp: 220.0,
    price: 199.0,
    discountPercent: 10,
    description: "The ATH-M50xBT2 delivers the legendary M50x studio sound with high-fidelity wireless portability. Packed with rare-earth 45mm large-aperture drivers, premium DAC chips, dual mics, and low-latency digital voice capturing for gamers and studio masterers alike.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBruFpwFO0LMQYjgpe4UzsONF1A6x6dzqedsFaaWEBufNhw-IwLZc3rSc9tnNugM8l7f-VlUQbUSvAZsvIxu8GNEehEcshxWgXgHuLnqTmEK2ibo4I4OkwIrYNULhjytFqIVuBj66vVJy0RpJMX4H9_CJC5Hvd3ksYA70UZtLfaXeNq4tIJkNjovYObY3Q1-FJDIk6b_oFszMUkj9Z1LfvrDQO1YLVt5uEa_ovm9kCx2q9SZuq0fTrKAgWeEEaaUORmP6j4vX6lucFP",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBruFpwFO0LMQYjgpe4UzsONF1A6x6dzqedsFaaWEBufNhw-IwLZc3rSc9tnNugM8l7f-VlUQbUSvAZsvIxu8GNEehEcshxWgXgHuLnqTmEK2ibo4I4OkwIrYNULhjytFqIVuBj66vVJy0RpJMX4H9_CJC5Hvd3ksYA70UZtLfaXeNq4tIJkNjovYObY3Q1-FJDIk6b_oFszMUkj9Z1LfvrDQO1YLVt5uEa_ovm9kCx2q9SZuq0fTrKAgWeEEaaUORmP6j4vX6lucFP"
    ],
    specs: {
      "Transducer Size": "45mm rare-earth voice coils",
      "DAC": "AK4331 premium Hi-Res DAC",
      "Battery Span": "Up to 50 Hours of battery lifespan"
    },
    inTheBox: [
      "ATH-M50xBT2 Professional Headset",
      "USB-C Charging cable",
      "Standard studio 1.2m headphone cable",
      "Leather storage pouch"
    ],
    warranty: "1 Year Audio-Technica Warranty",
    stock: 14,
    colors: [
      { name: "Studio Black", hex: "#111111" },
      { name: "Gunmetal Edition", hex: "#4b5563" }
    ]
  },
  {
    id: "smartwatch-series4",
    name: "Active Smartwatch Series 4 Pro",
    brand: "ShopSmart Labs",
    category: "Wearables",
    categorySlug: "wearables",
    slug: "smartwatch-series4",
    rating: 4.6,
    reviewCount: 382,
    mrp: 249.0,
    price: 199.5,
    discountPercent: 20,
    description: "Track your health, performance, and incoming daily messages seamlessly. Styled with premium silver aluminum frames and highly breathable hypoallergenic fluoropolymer white sport bands.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDVD670Kj8Cdk20M9AZf8BUpXfDQTtuu-t-91JdYhq_ZWMnoX3nj8Z4riy4Dy26kH6OS1t3PMGpKj-BMI0pFl6kgESPLOMKlWDIjo5EC130FEXPVAXlL4asMo2hZLkdwBiIBeFyS99WgzOgqbvQGnwC6MOYOKGTFFd9KXM274EVzklFHWTw2Np-pwVUVBnp5zZpjVxX5WXJvnP24Sd_yd-x_d4EzHZOJBC7-D2z_GtlRTNGlksaQ4bU-W9xqkiKVHcDtsNJ7vFnZ54C",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDVD670Kj8Cdk20M9AZf8BUpXfDQTtuu-t-91JdYhq_ZWMnoX3nj8Z4riy4Dy26kH6OS1t3PMGpKj-BMI0pFl6kgESPLOMKlWDIjo5EC130FEXPVAXlL4asMo2hZLkdwBiIBeFyS99WgzOgqbvQGnwC6MOYOKGTFFd9KXM274EVzklFHWTw2Np-pwVUVBnp5zZpjVxX5WXJvnP24Sd_yd-x_d4EzHZOJBC7-D2z_GtlRTNGlksaQ4bU-W9xqkiKVHcDtsNJ7vFnZ54C"
    ],
    specs: {
      "Display": "1.78 Inch Retina AMOLED Always On",
      "Sensors": "Heart Rate, ECG, SpO2 Blood Oxygen, Gyroscope",
      "Strap": "Hypoallergenic White Silicone Band"
    },
    inTheBox: [
      "ShopSmart Smartwatch Unit",
      "Hypoallergenic Sport Strap",
      "Magnetic Charging puck (USB-C)",
      "Advisory documentation"
    ],
    warranty: "1 Year Standard Replacement Warranty",
    stock: 2, // low stock
    colors: [
      { name: "Silver White", hex: "#e2e8f0" },
      { name: "Space Grey", hex: "#475569" }
    ]
  },
  {
    id: "walnut-headphone-stand",
    name: "Walnut Wood Headphone Stand Pro",
    brand: "ShopSmart Craft",
    category: "Accessories",
    categorySlug: "accessories",
    slug: "walnut-headphone-stand",
    rating: 4.9,
    reviewCount: 195,
    mrp: 49.99,
    price: 34.99,
    discountPercent: 30,
    description: "The most elegant home for your premium over-ear headphones. Carved entirely from premium dark native American walnut timber and reinforced with a weighted rust-proof anodized matte black steel foundation.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuByhd83sF1Y4VEGG67ctEkKiQzFwcDJtGdkkCoKSMXhJQcdYbdd-QojfK60C1B9nVRjq8eGRJzIIhMFwSKuweX97_Y1_CSbs1gxKJFs-PXvzGK3Z1lUZk06a4TzZPB1yRHLg3cEaMPgHA6mGL4-kl9NJ630iv8Rip5ZQusIRjw9nEVGO36_igihLXv0AuFeCtti1vvDKF7zbWg4FJ5C-wmQ3OKOtLcS9oAFEcTcAhMyeArk3e2P06b-jlanehH2e6qjv5qXbLlQTZ-l",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuByhd83sF1Y4VEGG67ctEkKiQzFwcDJtGdkkCoKSMXhJQcdYbdd-QojfK60C1B9nVRjq8eGRJzIIhMFwSKuweX97_Y1_CSbs1gxKJFs-PXvzGK3Z1lUZk06a4TzZPB1yRHLg3cEaMPgHA6mGL4-kl9NJ630iv8Rip5ZQusIRjw9nEVGO36_igihLXv0AuFeCtti1vvDKF7zbWg4FJ5C-wmQ3OKOtLcS9oAFEcTcAhMyeArk3e2P06b-jlanehH2e6qjv5qXbLlQTZ-l"
    ],
    specs: {
      "Timber": "Grade A American Walnut Hardwood",
      "Foundation": "Anodized Heavy Steel (anti-sliding silicon pads)",
      "Dimensions": "26.5cm Height x 11.5cm Base"
    },
    inTheBox: [
      "Walnut Headphone Stand Unit",
      "Assembly Screws & Allen Key Tool",
      "Silicone Protection Grip pads"
    ],
    warranty: "Lifetime structural integrity warranty",
    stock: 45,
    colors: [
      { name: "Walnut Wood", hex: "#5c4033" }
    ]
  }
];

export const MOCK_COUPONS: Coupon[] = [
  {
    code: "SAVE25",
    discountPercent: 25,
    expires: "2026-12-31",
    description: "Get 25% off storewide on all headphones and accessories!",
    minAmount: 100,
    claimed: false
  },
  {
    code: "WELCOME10",
    discountPercent: 10,
    expires: "2026-09-30",
    description: "First purchase coupon! Take 10% off your transaction.",
    minAmount: 50,
    claimed: true
  },
  {
    code: "SUPERDEAL40",
    discountPercent: 40,
    expires: "2026-07-15",
    description: "Flash midsummer coupon! 40% discount for orders above $200.",
    minAmount: 200,
    claimed: false
  }
];

export const MOCK_ADDRESSES: Address[] = [
  {
    id: "addr-home",
    firstName: "Suvesh",
    lastName: "Kumar",
    addressLine1: "Flat 402, Elite Residency",
    addressLine2: "12th Cross, Sector 4, HSR Layout",
    city: "Bengaluru",
    state: "Karnataka",
    pinCode: "560102",
    country: "India",
    phone: "+91 98765 43210",
    type: "home",
    isDefault: true
  },
  {
    id: "addr-work",
    firstName: "Suvesh",
    lastName: "Kumar",
    addressLine1: "Tower B, Corporate Tech Park",
    addressLine2: "Outer Ring Road, Bellandur",
    city: "Bengaluru",
    state: "Karnataka",
    pinCode: "560103",
    country: "India",
    phone: "+91 98765 11223",
    type: "work",
    isDefault: false
  }
];

export const MOCK_CARDS: SavedCard[] = [
  {
    id: "card-1",
    cardNumber: "**** **** **** 5729",
    expiry: "12/29",
    cardHolderName: "Suvesh Kumar",
    brand: "mastercard"
  },
  {
    id: "card-2",
    cardNumber: "**** **** **** 8841",
    expiry: "06/28",
    cardHolderName: "Suvesh Kumar",
    brand: "visa"
  }
];

export const FAQ_TOPICS = [
  {
    id: "faq-orders",
    title: "Orders & Shipments",
    faqs: [
      { q: "How do I track my active order?", a: "Once placed, visit 'Account > Orders' or select 'Track Order' on your confirmation dashboard to view automated carrier status live timestamps." },
      { q: "Can I modify my shipping address post purchase?", a: "To maintain maximum delivery speed, addresses can only be modified within 30 minutes of placing orders by contacting chat support directly with an order code." }
    ]
  },
  {
    id: "faq-payments",
    title: "Payments & Verification",
    faqs: [
      { q: "What secure payment options do you support?", a: "We support Visa, Mastercard, American Express, direct UPI wallets, Net Banking, EMI, and Cash on Delivery (COD) checked by ZIP codes." },
      { q: "What is Luhn visual credit check?", a: "Our premium interface validates credit card formats in real-time server structures via Luhn formulas to ensure frictionless transactions." }
    ]
  },
  {
    id: "faq-returns",
    title: "Returns & Refund policy",
    faqs: [
      { q: "What is the return policy timeframe?", a: "Every product holds a robust 30-day return eligibility. Return flow scheduling is completely automatic and can be triggered directly in your Order Detail view." },
      { q: "When will my refund reflection complete?", a: "Once approved at pickup inspection, refunds process instantly to original payment instruments (2-3 banking days) or as instant ShopSmart store wallet credits." }
    ]
  }
];
