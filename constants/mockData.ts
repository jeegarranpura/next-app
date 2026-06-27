export interface ShowcaseProduct {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  badge?: string;
  rating?: number;
}

export const HERO_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDpG4Cvisx2qqao4pdt2zPgY244yjcND_tkDLR8iNJ238nS1a3mFnl0Aos-1Zwwt4OGOZG9FIc-9_Eb7tyt_jHeN-wfWom6g2d5yJPfrXdk-G48UAKj865uFVrC8r-C_tC5tXgSQhRkJyGHTsv3ef1RWNOLU869nu0M1fre-SUhFzbTqKc7A5H-CCdtB7jrSQz7afEYmTZV_90O0CsvZDWriMz7k7kNZze_QGlFnvbatF0UmjYKxq6M815CFgPW-8E6m7ACIj-R3FTf";

export const BEST_SELLERS: ShowcaseProduct[] = [
  {
    id: "marble-fountain",
    name: "The Carrera Marble Fountain",
    category: "Kitchen & Dining",
    price: 185,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC68W4Hl1PtkKOiaOA0U5EqIusL4pvNTKzkU0D5euQkMg4qXPBYpi-9Nq9wdXQbhnFYEsBPNHkImnq5tdg7qdZqTtVz3jigepqhW0D5X9L-ib4NZBK8w0-YzHneF-5onGjZ4dt9OdKyPmQf4RPvCc0DLkzXraWZ7H0ET1-IouELW7UNRvxV26KG5qtOiL9h-53cdrmbLWdjpxBHTOL6I-_oqpsOHAapi8mvPLkBYAyDbPr_dGcoQXn4lDyViHFBXEsZIqx2CDzzQRJb",
    badge: "Limited",
  },
  {
    id: "midnight-tote",
    name: "Midnight Traveler's Tote",
    category: "Travel & Outdoors",
    price: 420,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuArv9ik01wAxqRmReEEHzxx4kjMsGynbD6GVz3naOmBJWR6E-vwykrHe8kPA2eIWAm09F9u4X3XAtKgA8Dip_vaPZA84C-O3azsLGERiDMgH_DkIhdgnbc3p0fFB5Fv3ulRYRRUhePw00plNdJzAEDffm_-9nECg-5ukXJDL_P9i7QXA1z04JusjRVBE-YtYYq3NjoPJ_AI2CTeA1E43HnDOeiLA1BRru08TIIiGoUfpbl6oqQzlnh-1KYafsepjChjOrKIaiIMC0Fn",
  },
  {
    id: "aran-knit",
    name: "Aran Heritage Knit",
    category: "Apparel",
    price: 115,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCut0SlR2h0pe1M5_-ofagQlqY07GPUh3DOvznS_ef7Af66DC3c_J5vqnaBn_v67L4mzSyF5TnCzMLWmsoM0zY1G027O2I4FaogypcLh0MU3-rjW0bbKzHXarCWJgPxleGtjOGpy3jZPyTUOOzqlqQ0mu5VoQ6RMP6yPV0f264oWzbMdxEP99nh3aujPMlzcEHadXOqmTTxlF1e3fWZ1OV5BYMISfAedWPL6Eep9oqxjZrpyCG0Ym6gX1eCK_ZSCRHOOLMg8G0OAo_f",
  },
  {
    id: "scandi-perch",
    name: "Scandi Avian Perch",
    category: "Small Pets & Birds",
    price: 345,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCZWT4ijocJsAh5oC3rTO_OTNsyidYfavDzKJa2B57_FngjSaq1thN_jK_SngT0zJKj3kKL32Cya2WI5gd1HorPF3qmfPwT7IqpRGSBC7KnFg2_VqHJPIaBj5KAQIaRo5QMBKJDcOd3fKRn82u-yix5r_I4JIGsRjte_T10Ceh2fd4XqMKmMyg-22a6Q9IBrUEiEFXKs0inOhl7zq7-WMTBsx1LZkqyul9tcid9fKfMjQ0ysfZOoF2g7t2FSyNifa2zKKutToamnBPK",
  },
];

export const LISTING_PRODUCTS: ShowcaseProduct[] = [
  {
    id: "velvet-bed",
    name: "Velvet Heirloom Bed",
    category: "Ancestral Bedding",
    price: 345,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA0WVkX6Z5_QPnfshrvCXry-axNvQ7-R0JfLKpQyTyHrGvN40krKO8U6XuO1uS9CazX2GqoTXM2E5x0vZHA4DQtjrxHouy36y5G2Yfih_ygXwcmf-F2hqn0mmL736QNXLJ8oWTJJS-CzJI4vxlhR6rjFNBBasWD8fj5S8wJEZTW0rDlr5M-kPRCfvbW_b6r3U36bNwizBHNC-N_oqsKG-nTs71v3YR5kiF2yjE_8QiBOQwqX1c80u40n2yKg8gRpotQD4ElOCIutSA7",
    badge: "Heritage Item",
    rating: 5,
  },
  ...BEST_SELLERS,
];

export const PRODUCT_DETAIL = {
  id: "artisanal-elixir",
  name: "Artisanal Wellness Elixir",
  price: 84,
  category: "Pharmacy",
  badge: "Heritage Edition",
  rating: 5,
  reviewCount: 48,
  inStock: true,
  description:
    "A masterfully curated blend of ancestral botanical extracts and modern clinical science. Designed to revitalize the spirit and physical vitality of your most cherished companions through cold-pressed purity.",
  images: [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCxSjacsYVfC9dPobyrMjO70T1Hj0O4rH3M5-wqmmJy1Z6GapDTxw5nEV2QkH-uB7J1Vk5WpyHdv_NidDi8jZBiSb6AF2i_aiZJKmKdq1czpkqJO317fCr53V1tF_KTkuk3GUBVxkrDq3GpvU9A3kXTW70HDyf0Y1NYHFbzrbiOv4RS47Yh_loEf8rz37hrEdS_mUdWNnkc2XsOBzDR0aIV4mmXuzyPnrqop-oVSL5nRBImr5W3vuqvlfAyfriTjEU6I38ZMaXCxbZG",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAUBJIii2zncgavZW34JrEVTbaxDcJnkp8fvi0T8z1CRmgaWnDmxlkNKSBpkpDwZkzKLtj_upBcgHcRh01GGPdY7rjXxfrdSw33ow19ys5WdRCk5EUfOFdvU4QNz_hwM4Jhr23efOdtbOTTVzSB91v9labZH9b55JcqUz8kfYYYEqYnufUls6o0kMRLiiwikom2clGyKdskBusATzbX8pzuMkTqif0JW8YPRCnehOnn_UdVtIlt2CFvSkLFy-c3P2jLr-IbZHfMPFTg",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuA0rILPmFk182cKFsDKtU1boC2gNr4aqMhHvaBvuxcrk0NQ6FZaljUxORIUrAkI1aMcZFFbbZqS8OvZdxgu8kknuxTijx56tvpjhnM5H4uNn2lgIKI76I1Pz5SlAU2bAZz9IBTI89qVSDHGN8z6GEXC4Vx19Yuw2CsQRGKJlajvOizZiR2-GXlzqL2PjYTrMDBhKVpFbHPDqkqRQhERpAYJadHnjC2OUm_zzFMbe_3Wl_lsaoCSoGDHhwcKoMCiQoTJ-AE2GOXIoVsK",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDsIGAZhNldGG6VIa-VSbExVFDhaztcBw-UFPo5FidC-tO3sI4pLxEjKeU7iIG2YRckvK38GldfTEU5LYyM961ROwVXmPLsmRc_NW-tlPWxwQwXhL0bZ-bQ3HIspGatkWGW6u0N_elcjJf9XvWCPI0XkftuObo95eKvhfZ-TS_mii5oYDiEP3vqKdoIpuof1C8NKUR5qGaLvd-JMDz9YEd_F9TbUzoaBmJzloK4g9iocMDxpOZ09fxmoe2A-yhmvtyS_JxI9kL7xd4P",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDg88w9ZHU2HUgvsWJ5oRAlHu5ROhEugDlydbhT0p0JCFKKlhk8D6Ze2uYW4QEqreFRmhBNOiPsnVj2J0uhrsTVi6sU2c1q_qocF3XOTjyqrHhzjfBhET_79-R1y4Tr_QprnMAo74Nmi_vzJcef1g31TQu5kgjhSNJwIc0s33VCrkd1TUVkLVHXs8JiYnhPataul2QYPWCr343RpmGktXEk3IAOh5o5l0xQdt9BX5QZ1RzEQsIteiagcB0FWnv1MPEmzVnfYFUJJ72k",
  ],
  ingredients: [
    {
      name: "Ashwagandha Extract",
      description:
        "A potent adaptogen sourced from the hills of the Himalayas to manage environmental stress in pets.",
    },
    {
      name: "Cold-Pressed Hemp",
      description:
        "Rich in essential fatty acids for a lustrous coat and robust inflammatory response.",
    },
    {
      name: "Maritime Pine Bark",
      description:
        "Packed with proanthocyanidins to support cardiovascular health and cellular integrity.",
    },
    {
      name: "Artisanal Honey",
      description:
        "Wild-harvested honey provides natural enzymes and a flavor profile they naturally crave.",
    },
  ],
  dosage: [
    { size: "Small (Under 10kg)", amount: "2 Drops" },
    { size: "Medium (10-25kg)", amount: "5 Drops" },
    { size: "Large (25kg+)", amount: "8 Drops" },
  ],
};

export const CHECKOUT_ITEMS = [
  {
    name: "Heritage Leather Collar",
    variant: "Size: Medium • Cognac",
    price: 85,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCeohdk_w679uC8B4KfbDoN-yUzVop1Yov2di0ASX3GCurxIEl0IqNTT5hgpvVETYgdYpNTqe696OAm4OoFhLhE5Ws_HqZGW5DXgSYUABIXT95w9gWJd8PVHXMugTSKocGBk12_2YD3E3oH_WuQNSkzIZkNPHOpcRiuGabtuIdD6eAuQ6_IftFALMQz9BtIw-gBAD-4x4Zt7yTSvAWlrfEVlTACauzWK4C9tnhNOwe0966iWLYwn56WJ0JvVPFBpbaPlsE6Y25yoeO1",
  },
  {
    name: "Sculptural Ceramic Bowl",
    variant: "Color: Midnight Matte",
    price: 42,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDCfRF5XLkYFJSn-9Yw27N_2dMBvunuqO9rDMkdRsjEcIQL-SYIAd4oax6CvX7Jnjem-G3eoa9F1W2H8MSGYmkz6kvUe3pIYI4SCjbmGPlaxvoo1QL8B9Df17TYuqJjUxBwJsRWEB5ECzN4I_NMv6iYJEps2aAVwozvEytqy4ho1kXWfwruQHMZAkqzI1XvmWytIDzDUQd_3GDRw56AABROfHEyFw5947wf8TsIl_yIbc7vn9HZ0RhTh787t8M47ONE2M4-fbyXPV4e",
  },
];

export const LOGIN_HERO_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCoWk8CLHL936JTrZLqmuECNu_aMV8Gqc33K9l_YXS0A7uqGQpEpG_aD4YhF2FXEU9DNCz_HpLKgaCH7li90FsXTXHZH9IRnd54GRKBrshkUjQqF1u4wLE63ybTTztXZ8upA0AIIoTp5SahLCopQjH1KWM_HKMXWI7JnHmA9BvMuqH7WC_i-KbT60kGU3wHrLGw89bhLhAmjVaQt8cUnlQs_mh5Bb8qn-v8UOQ0D98PFaF48rHY0gacw_bubiJiVhomgCgu16YXWuYl";
