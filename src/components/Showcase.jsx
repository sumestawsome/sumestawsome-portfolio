import { useState, useEffect } from 'react';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../lib/firebase';
import { projects as fallbackProjects } from '../data/projects';
import { ExternalLink, Star, FolderGit2 } from 'lucide-react';
import { Badge, Card, Heading, Skeleton, Text } from '@/components/ui';

export default function Showcase() {
  const [featuredProjects, setFeaturedProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function fetchFeaturedProjects() {
      if (!isFirebaseConfigured || !db) {
        setFeaturedProjects(fallbackProjects);
        setLoading(false);
        return;
      }

      try {
        const q = query(
          collection(db, 'projects'),
          where('isFeatured', '==', true)
        );
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
          const docs = [];
          querySnapshot.forEach((docSnap) => {
            docs.push({ id: docSnap.id, ...docSnap.data() });
          });
          docs.sort((a, b) => (Number(a.order) || 99) - (Number(b.order) || 99));
          const topProjects = docs.slice(0, 6);
          if (isMounted) {
            setFeaturedProjects(topProjects);
            setLoading(false);
          }
        } else if (isMounted) {
          setFeaturedProjects(fallbackProjects);
          setLoading(false);
        }
      } catch (err) {
        console.warn('[Showcase] Gagal memuat karya terpilih dari Firestore, beralih ke data lokal:', err);
        if (isMounted) {
          setFeaturedProjects(fallbackProjects);
          setLoading(false);
        }
      }
    }

    fetchFeaturedProjects();

    return () => {
      isMounted = false;
    };
  }, []);

  const displayList = featuredProjects.length > 0 ? featuredProjects : fallbackProjects;

  return (
    <section id="karya" className="py-16 md:py-24 bg-slate-50 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-zinc-200 gap-4">
          <div>
            <Badge
              variant="semesta"
              icon={<FolderGit2 className="w-3.5 h-3.5" />}
              className="mb-3"
            >
              PORTFOLIO SHOWCASE
            </Badge>
            <Heading as="h2" className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              Karya Terpilih &amp; Eksplorasi Nyata
            </Heading>
          </div>
          <Text variant="muted" className="text-sm sm:text-base max-w-md">
            Mulai dari motion graphic naratif, digital imaging Photoshop, hingga aplikasi web
            interaktif berbasis React.
          </Text>
        </div>

        {/* Project Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((item) => (
              <Card key={item} className="p-5 space-y-4">
                <Skeleton className="aspect-video w-full" />
                <Skeleton className="h-5 w-2/3" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-10 w-full" />
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayList.map((project) => {
              const projectImg = project.coverImage || project.image;
              const projectTags =
                Array.isArray(project.tags) && project.tags.length > 0
                  ? project.tags
                  : Array.isArray(project.tools)
                    ? project.tools
                    : [];
              const projectLink = project.demoUrl || project.projectUrl || project.url || '#';

              return (
                <Card
                  key={project.id || project.slug}
                  className="flex flex-col justify-between hover:border-zinc-400 transition-colors duration-200 group overflow-hidden"
                >
                  <div>
                    {/* 16:9 Landscape Image Preview */}
                    <div className="aspect-video w-full overflow-hidden border-b border-zinc-200 bg-zinc-100 relative rounded-none">
                      <img
                        src={projectImg}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 rounded-none"
                        loading="lazy"
                      />
                    </div>

                    {/* Card Body */}
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-2 gap-2">
                        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
                          {project.category}
                        </span>
                        {project.isFeatured !== false ? (
                          <Badge
                            variant="warning"
                            size="sm"
                            icon={<Star className="w-3 h-3 fill-amber-500 text-amber-600 shrink-0" />}
                          >
                            {project.featuredLabel || 'Terpilih'}
                          </Badge>
                        ) : null}
                      </div>

                      <Heading as="h3" className="text-xl mb-3">
                        {project.title}
                      </Heading>

                      <Text variant="muted" className="text-sm mb-6">
                        {project.description || project.excerpt}
                      </Text>

                      <div className="flex flex-wrap gap-1.5 mb-2">
                        {projectTags.map((tool, idx) => (
                          <Badge key={idx} variant="neutral" size="sm" className="normal-case tracking-normal">
                            {tool}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Action Button */}
                  <div className="p-6 pt-0">
                    <a
                      href={projectLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-zinc-950 hover:bg-semesta text-white text-sm font-semibold transition-colors border border-transparent rounded-none shadow-none"
                    >
                      <span>Lihat Detail Proyek</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
