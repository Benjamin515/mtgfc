import { ShoppingCart, Search } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { mockProducts } from '../data/mockData';

export function Shop() {
  const categories = ['All', 'Jerseys', 'Training', 'Accessories'];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-[#18355f] text-white py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 mb-4">
            <ShoppingCart size={40} className="text-[#cc9f4b]" />
            <h1 className="text-4xl md:text-5xl font-bold">Official Shop</h1>
          </div>
          <p className="text-xl text-gray-300">
            Get official Mitunguu United merchandise and show your support.
          </p>
        </div>
      </section>

      {/* Products */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {/* Filters */}
          <div className="flex flex-wrap gap-4 mb-8">
            {categories.map((category) => (
              <Button key={category} variant="outline">
                {category}
              </Button>
            ))}
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockProducts.map((product) => (
              <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div
                  className="h-64 bg-cover bg-center relative"
                  style={{ backgroundImage: `url(${product.image})` }}
                >
                  {!product.inStock && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                      <Badge variant="destructive">Out of Stock</Badge>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <Badge variant="outline" className="mb-2">
                    {product.category}
                  </Badge>
                  <h3 className="font-bold mb-2 line-clamp-2">{product.name}</h3>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="text-2xl font-bold text-[#18355f]">
                      KSh {product.price.toLocaleString()}
                    </div>
                  </div>
                  {product.sizes && product.sizes.length > 0 && (
                    <div className="mt-3 pt-3 border-t">
                      <div className="text-xs text-gray-600 mb-2">Available Sizes:</div>
                      <div className="flex gap-2">
                        {product.sizes.map((size) => (
                          <div
                            key={size}
                            className="w-8 h-8 border rounded flex items-center justify-center text-xs"
                          >
                            {size}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  <Button
                    className="w-full mt-4 bg-[#cc9f4b] hover:bg-[#b88d42] text-[#23201e]"
                    disabled={!product.inStock}
                  >
                    {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Shop Benefits */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#18355f] mb-8 text-center">Why Shop With Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6 text-center">
              <div className="text-4xl mb-4">🎽</div>
              <h3 className="font-bold text-lg mb-2">100% Official</h3>
              <p className="text-gray-600 text-sm">
                All merchandise is officially licensed and supports the club.
              </p>
            </Card>
            <Card className="p-6 text-center">
              <div className="text-4xl mb-4">🚚</div>
              <h3 className="font-bold text-lg mb-2">Free Delivery</h3>
              <p className="text-gray-600 text-sm">
                Free delivery within Meru County on orders over KSh 2,000.
              </p>
            </Card>
            <Card className="p-6 text-center">
              <div className="text-4xl mb-4">↩️</div>
              <h3 className="font-bold text-lg mb-2">Easy Returns</h3>
              <p className="text-gray-600 text-sm">
                30-day return policy on all unworn merchandise.
              </p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
