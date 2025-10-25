import { useEffect, useState } from 'react';
import Navigation from '../components/Navigation';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import ExperienceSection from '../components/ExperienceSection';
import SkillsSection from '../components/SkillsSection';
import ProjectsSection from '../components/ProjectsSection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';
import ServerDownPage from '../components/ServerDownPage';
import { fetchResumeData } from '../lib/api';

export default function Portfolio() {
  const [resumeData, setResumeData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadResumeData = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchResumeData();
      setResumeData(data);
    } catch (err) {
      setError(err);
      console.error('Failed to load resume data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadResumeData();

    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px',
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in-up');
        }
      });
    }, observerOptions);

    const sections = document.querySelectorAll('section');
    sections.forEach((section) => {
      section.classList.add('opacity-0');
      observer.observe(section);
    });

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  // 로딩 중
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-lg text-muted-foreground">데이터를 불러오는 중...</p>
        </div>
      </div>
    );
  }

  // 서버 연결 실패
  if (error) {
    return <ServerDownPage onRetry={loadResumeData} />;
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <HeroSection data={resumeData} />
        <AboutSection data={resumeData} />
        <ExperienceSection data={resumeData} />
        <SkillsSection data={resumeData} />
        <ProjectsSection data={resumeData} />
        <ContactSection data={resumeData} />
      </main>
      <Footer />

      <style>{`
        .opacity-0 {
          opacity: 0;
          transform: translateY(30px);
        }

        .fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </div>
  );
}
