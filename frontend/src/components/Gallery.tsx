import { useGetGalleryImages } from '../hooks/useQueries';
import { Skeleton } from '@/components/ui/skeleton';

export default function Gallery() {
  const { data: galleryImages, isLoading } = useGetGalleryImages();

  // Default gallery images from assets
  const defaultImages = [
    { src: '/assets/generated/recovery-van-hero.dim_800x600.jpg', alt: 'Recovery Van' },
    { src: '/assets/generated/towing-operation.dim_600x400.jpg', alt: 'Towing Operation' },
    { src: '/assets/generated/recovery-van-equipment.dim_600x400.jpg', alt: 'Recovery Equipment' },
    { src: '/assets/generated/roadside-assistance.dim_600x400.jpg', alt: 'Roadside Assistance' },
    { src: '/assets/generated/tow-truck-front.dim_600x400.jpg', alt: 'Tow Truck' },
  ];

  return (
    <section id="gallery" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Our Fleet & Operations</h2>
          <p className="text-lg text-muted-foreground">
            Professional equipment and experienced team ready to assist you
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Skeleton key={i} className="aspect-[4/3] rounded-xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {defaultImages.map((image, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-xl border border-border bg-card hover:shadow-xl transition-all duration-300"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <p className="text-foreground font-semibold p-4">{image.alt}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
