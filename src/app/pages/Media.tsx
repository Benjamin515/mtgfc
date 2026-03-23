import { useState } from 'react';
import { Camera, Video, Download } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Dialog, DialogContent } from '../components/ui/dialog';
import { mockMedia } from '../data/mockData';

export function Media() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const photos = mockMedia.filter((item) => item.type === 'photo');
  const videos = mockMedia.filter((item) => item.type === 'video');

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-[#18355f] text-white py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 mb-4">
            <Camera size={40} className="text-[#cc9f4b]" />
            <h1 className="text-4xl md:text-5xl font-bold">Media Gallery</h1>
          </div>
          <p className="text-xl text-gray-300">
            Browse photos and videos from matches, training sessions, and club events.
          </p>
        </div>
      </section>

      {/* Media Gallery */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="photos">
            <TabsList className="mb-8">
              <TabsTrigger value="photos" className="flex items-center gap-2">
                <Camera size={18} />
                Photos ({photos.length})
              </TabsTrigger>
              <TabsTrigger value="videos" className="flex items-center gap-2">
                <Video size={18} />
                Videos ({videos.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="photos">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {photos.map((item) => (
                  <Card
                    key={item.id}
                    className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow group"
                    onClick={() => setSelectedImage(item.url)}
                  >
                    <div className="relative">
                      <div
                        className="h-64 bg-cover bg-center"
                        style={{ backgroundImage: `url(${item.thumbnail})` }}
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-center justify-center">
                        <Camera
                          className="text-white opacity-0 group-hover:opacity-100 transition-opacity"
                          size={40}
                        />
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <h3 className="font-medium line-clamp-1">{item.title}</h3>
                          <p className="text-sm text-gray-600 mt-1">
                            {new Date(item.date).toLocaleDateString()}
                          </p>
                        </div>
                        <Badge variant="outline" className="flex-shrink-0">
                          {item.category}
                        </Badge>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="videos">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {videos.map((item) => (
                  <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="relative">
                      <div
                        className="h-64 bg-cover bg-center"
                        style={{ backgroundImage: `url(${item.thumbnail})` }}
                      />
                      <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                        <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center">
                          <Video className="text-[#18355f]" size={32} />
                        </div>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <h3 className="font-medium line-clamp-1">{item.title}</h3>
                          <p className="text-sm text-gray-600 mt-1">
                            {new Date(item.date).toLocaleDateString()}
                          </p>
                        </div>
                        <Badge variant="outline" className="flex-shrink-0">
                          {item.category}
                        </Badge>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-[#18355f] mb-8">Browse by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Match Day', 'Training', 'Community', 'Team'].map((category) => (
              <Card
                key={category}
                className="p-6 text-center hover:shadow-lg transition-shadow cursor-pointer"
              >
                <div className="text-3xl mb-2">
                  {category === 'Match Day' && '⚽'}
                  {category === 'Training' && '🏃'}
                  {category === 'Community' && '🤝'}
                  {category === 'Team' && '👥'}
                </div>
                <h3 className="font-medium">{category}</h3>
                <p className="text-sm text-gray-600 mt-1">
                  {mockMedia.filter((m) => m.category === category).length} items
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Image Lightbox */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-5xl p-0">
          {selectedImage && (
            <img src={selectedImage} alt="Gallery" className="w-full h-auto" />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
