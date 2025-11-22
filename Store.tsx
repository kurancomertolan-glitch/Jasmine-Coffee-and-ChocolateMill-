
import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { Product } from '../types';

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "قهوة عربية (الخلطة الليبية)",
    nameAr: "الخلطة الليبية الأصلية",
    price: 0, // Hidden
    category: "coffee",
    image: "https://image.pollinations.ai/prompt/light%20roasted%20coffee%20beans%20mixed%20with%20green%20cardamom%20pods%20and%20saffron%20threads%20macro?width=400&height=400&nologo=true",
    description: "خلطة تقليدية فاخرة بالهيل والزعفران، تحميص خفيف على الطريقة الليبية."
  },
  {
    id: 2,
    name: "قهوة برازيلية كحلة",
    nameAr: "تحميص داكن",
    price: 0,
    category: "coffee",
    image: "https://image.pollinations.ai/prompt/shiny%20dark%20roast%20coffee%20beans%20close%20up%20luxury%20texture?width=400&height=400&nologo=true",
    description: "حمصة داكنة قوية للمزاج العالي، نكهة غنية وكثيفة."
  },
  {
    id: 3,
    name: "قهوة برازيلية وسط",
    nameAr: "تحميص متوسط",
    price: 0,
    category: "coffee",
    image: "https://image.pollinations.ai/prompt/fresh%20medium%20roast%20coffee%20beans%20pile%20high%20quality?width=400&height=400&nologo=true",
    description: "قهوة متوازنة مع إيحاءات المكسرات والشيكولاتة الخفيفة."
  },
  {
    id: 4,
    name: "قهوة إكسبريس (إسبريسو)",
    nameAr: "حبوب الإسبريسو",
    price: 0,
    category: "coffee",
    image: "https://image.pollinations.ai/prompt/dark%20roast%20espresso%20coffee%20beans%20pile%20shiny%20oil%20macro%20texture?width=400&height=400&nologo=true",
    description: "حبوب إسبريسو محمصة بعناية، غنية بالزيوت وقوام ممتلئ."
  },
  {
    id: 5,
    name: "قهوة أثيوبية",
    nameAr: "سيدامو فاخر",
    price: 0,
    category: "coffee",
    image: "https://image.pollinations.ai/prompt/ethiopian%20coffee%20beans%20heap%20natural%20lighting?width=400&height=400&nologo=true",
    description: "نكهات فاكهية وزهرية مميزة مع حموضة مشرقة."
  },
  {
    id: 6,
    name: "قهوة هندية",
    nameAr: "مونسون مالابار",
    price: 0,
    category: "coffee",
    image: "https://image.pollinations.ai/prompt/raw%20monsooned%20malabar%20coffee%20beans%20texture?width=400&height=400&nologo=true",
    description: "قوام ممتلئ، حموضة منخفضة، ونكهات توابل خفيفة."
  },
  {
    id: 7,
    name: "قهوة الياسمين",
    nameAr: "خلطة الياسمين الخاصة",
    price: 0,
    category: "coffee",
    image: "https://image.pollinations.ai/prompt/roasted%20coffee%20beans%20scattered%20with%20white%20jasmine%20flowers%20top%20view?width=400&height=400&nologo=true",
    description: "خلطة عطرية خاصة ومميزة تفوح برائحة الياسمين."
  },
  {
    id: 8,
    name: "علبة شوكولاتة بلجيكية",
    nameAr: "تشكيلة فاخرة",
    price: 0,
    category: "chocolate",
    image: "https://image.pollinations.ai/prompt/luxury%20box%20of%20belgian%20chocolates?width=400&height=400&nologo=true",
    description: "تشكيلة متنوعة من الشوكولاتة البلجيكية الفاخرة للمناسبات."
  },
  {
    id: 9,
    name: "لوح شوكولاتة بالبندق",
    nameAr: "شوكولاتة بالحليب",
    price: 0,
    category: "chocolate",
    image: "https://image.pollinations.ai/prompt/milk%20chocolate%20bar%20with%20hazelnuts?width=400&height=400&nologo=true",
    description: "شوكولاتة بالحليب غنية مع حبات البندق الكاملة."
  },
  {
    id: 10,
    name: "دلة قهوة عربية",
    nameAr: "دلة ذهبية",
    price: 0,
    category: "supplies",
    image: "https://image.pollinations.ai/prompt/golden%20arabic%20coffee%20dallah%20pot?width=400&height=400&nologo=true",
    description: "دلة ذهبية ستانلس ستيل عالية الجودة للتقديم."
  },
  {
    id: 11,
    name: "هيل هندي فاخر",
    nameAr: "حبوب هيل خضراء",
    price: 0,
    category: "supplies",
    image: "https://image.pollinations.ai/prompt/green%20cardamom%20pods%20pile%20macro?width=400&height=400&nologo=true",
    description: "حبوب هيل خضراء جامبو، نكهة قوية وعطرية."
  },
  {
    id: 12,
    name: "زعفران سوبر نقيل",
    nameAr: "زعفران أصلي",
    price: 0,
    category: "supplies",
    image: "https://image.pollinations.ai/prompt/glass%20jar%20of%20red%20saffron%20threads%20spilled%20on%20table%20next%20to%20purple%20saffron%20crocus%20flowers%20purple%20background%20high%20quality%20photography?width=400&height=400&nologo=true",
    description: "خيوط زعفران فاخرة ونقية (1 جرام)."
  }
];

interface StoreProps {
  addToCart: (product: Product) => void;
}

export const Store: React.FC<StoreProps> = ({ addToCart }) => {
  const [filter, setFilter] = useState<'all' | 'coffee' | 'chocolate' | 'supplies'>('all');

  const filteredProducts = filter === 'all' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === filter);

  const categories = [
    { id: 'all', label: 'كل المنتجات' },
    { id: 'coffee', label: 'القهوة' },
    { id: 'chocolate', label: 'الشوكولاتة' },
    { id: 'supplies', label: 'المستلزمات' },
  ];

  const handleWhatsAppClick = (productName: string) => {
    const phoneNumber = "218918132996";
    const message = `السلام عليكم، أريد الاستفسار عن سعر: ${productName}`;
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="pb-20 font-arabic">
      {/* Hero Section */}
      <div className="relative bg-stone-900 py-16 sm:py-24">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="https://image.pollinations.ai/prompt/panoramic%20dark%20moody%20coffee%20shop%20beans%20roasting?width=1920&height=600&nologo=true"
            alt="Coffee background"
            className="w-full h-full object-cover opacity-40"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            مطحن الياسمين للبن والشوكولاته
          </h1>
          <p className="mt-6 text-xl text-stone-300 max-w-3xl mx-auto leading-relaxed">
            استمتع بالطعم الأصيل من قلب تاجوراء. قهوة محمصة فاخرة وشوكولاتة راقية.
          </p>
          <div className="mt-10 flex justify-center gap-4">
            <button 
              onClick={() => setFilter('coffee')}
              className="px-8 py-3 border border-transparent text-base font-medium rounded-md text-stone-900 bg-amber-500 hover:bg-amber-600 md:py-4 md:text-lg"
            >
              تسوق القهوة
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id as any)}
              className={`px-4 py-2 rounded-full text-base font-semibold transition-colors ${
                filter === cat.id
                  ? 'bg-stone-800 text-white'
                  : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-100'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-10 gap-x-6 xl:gap-x-8">
          {filteredProducts.map((product) => (
            <div key={product.id} className="group relative bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden border border-stone-100">
              <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden bg-stone-200 xl:aspect-w-7 xl:aspect-h-8">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover object-center group-hover:opacity-90 transition-opacity"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-lg font-bold text-stone-900">{product.name}</h3>
                    <p className="text-md font-medium text-amber-700 mt-1">{product.nameAr}</p>
                  </div>
                </div>
                <p className="mt-2 text-sm text-stone-500 line-clamp-2">{product.description}</p>
                <div className="mt-6">
                  <button
                    onClick={() => handleWhatsAppClick(product.name)}
                    className="w-full flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-green-600 hover:bg-green-700 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 ml-2" />
                    لمعرفة السعر إضغط هنا
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
