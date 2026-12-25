import { useTheme } from '@/contexts/ThemeContext';
import Link from 'next/link';
import { projectRoutes } from '@/constants/navigation';
import { useRouter } from 'next/navigation';

export default function ProjectCard({ project, onClick }) {
  const { darkMode } = useTheme();
  const router = useRouter();

  // Projects with an externalUrl open that site instead of a case study, and
  // those with a playUrl open an app on this site. Both get their own tab.
  const opensNewTab = Boolean(project.externalUrl || project.playUrl);

  // Apps on this site are separate from it, so they need a full page load
  const Card = project.playUrl ? 'a' : Link;

  const handleClick = (e) => {
    if (opensNewTab) return;
    e.preventDefault();
    const route = projectRoutes[project.id];
    if (route) {
      onClick(); // Update the active tab
      router.push(route); // Navigate to the project
    }
  };

  return (
    <Card
      href={project.playUrl || project.externalUrl || projectRoutes[project.id]}
      onClick={handleClick}
      {...(opensNewTab && { target: '_blank', rel: 'noopener noreferrer' })}
      className={`block rounded-lg overflow-hidden shadow-lg transition-transform hover:scale-[1.02] ${
        darkMode ? "bg-[#3A3F42]" : "bg-white"
      }`}
    >
      <div className="relative">
        <img
          src={project.image}
          alt={`${project.title} preview`}
          className="w-full aspect-[7/4] object-cover"
        />
        <div className="p-6 flex flex-col h-full justify-between">
          <div className="flex items-baseline gap-2 mb-2">
            <span 
              className="text-sm font-semibold"
              style={{ color: darkMode ? project.companyColorDark : project.companyColor }}
            >
              {project.company}
            </span>
            <span className={`text-sm font-semibold ${
              darkMode ? "text-white" : "text-[#333]"
            }`}>
              {project.title}
              {opensNewTab && (
                <>
                  <i className="fas fa-arrow-up-right-from-square ml-2 text-xs" aria-hidden="true"></i>
                  <span className="sr-only"> (opens in a new tab)</span>
                </>
              )}
            </span>
          </div>
          {project.companyNote && (
            <p className={`text-sm -mt-1 mb-2 ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
              {project.companyNote}
            </p>
          )}
          <p className={`text-lg md:text-xl font-semibold ${
            darkMode ? "text-gray-300" : "text-[#666]"
          } mt-2`}>
            {project.description}
          </p>
          <div className="mt-6 flex items-center gap-2">
            <span className={`text-sm ${
              darkMode ? "text-gray-400" : "text-gray-600"
            }`}>
              {project.timeline}, {project.role}
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
}