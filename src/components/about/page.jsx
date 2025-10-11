'use client';
import Image from 'next/image';

export default function AboutPage() {
  return (
    <div id={'about'} className="min-h-screen bg-gradient-to-br from-yellow-100 via-amber-200 to-yellow-300 text-gray-800 px-6 py-12">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold font-serif text-yellow-900 mb-4">About Adey Restaurant</h1>
          <p className="text-lg leading-relaxed">
            Welcome to <span className="font-semibold">Adey Restaurant</span>, your gateway to the vibrant flavors and warm hospitality of Ethiopia. Named after the iconic <em>Adey Abeba</em> flower, our restaurant is a celebration of tradition, unity, and culinary artistry.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <Image
              src="/images/landingImage.png"
              alt="Traditional Ethiopian dish"
              width={500}
              height={400}
              className="rounded-xl shadow-lg"
            />
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-4 text-amber-700">Our Story</h2>
            <p className="text-base leading-relaxed">
              At Adey, we believe that food is more than nourishment — it’s a symbol of connection. Sharing injera and wot from a communal plate reflects the deep bonds of Ethiopian culture. Since opening our doors, we’ve created a space where guests feel at home, surrounded by the aromas of spices and the rhythm of tradition.
            </p>
            <p className="mt-4 text-base leading-relaxed">
              Whether you're here for a hearty breakfast, a festive dinner, or a quiet coffee ceremony, our menu offers authentic dishes prepared with love and locally sourced ingredients. From spicy doro wat to delicate vegetarian platters, every bite tells a story.
            </p>
          </div>
        </div>

        <div className="mt-12 text-center">
          <h2 className="text-2xl font-bold text-amber-700 mb-2">Why Choose Us?</h2>
          <ul className="list-disc list-inside text-left max-w-3xl mx-auto text-base leading-relaxed">
            <li>Authentic Ethiopian recipes passed down through generations</li>
            <li>Warm, garden-inspired ambiance that reflects Ethiopian hospitality</li>
            <li>Full-service catering for weddings, anniversaries, and cultural events</li>
            <li>Vegetarian and vegan-friendly options with rich flavors</li>
          </ul>
        </div>
      </div>
    </div>
  );
}