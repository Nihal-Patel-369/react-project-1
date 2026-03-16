import { RiBarChartFill, RiUserCommunityFill, RiVerifiedBadgeFill, RiStackedChartLine, RiGlobalLine, RiCheckboxCircleLine } from '@remixicon/react'
// images
import logoDark from '/images/primary-logo.webp'
import logoLight from '/images/secondary-logo.webp'
import awardRoundedText from '/images/award-rounded-text.svg'
import marquee1 from '/images/marquee/marquee-1.webp'
import marquee2 from '/images/marquee/marquee-2.webp'
import aboutBanner from '/images/about/h10-about-banner.webp'
import c1 from '/images/about/client-1.webp'
import c2 from '/images/about/client-2.webp'
import c3 from '/images/about/client-3.webp'
import processGlow from '/images/h7testi-shape.png'
import project1 from '/images/projects/h6-project-1.webp'
import project2 from '/images/projects/h6-project-2.webp'
import project3 from '/images/projects/h6-project-3.webp'
import project4 from '/images/projects/h6-project-4.webp'
import footerShape from '/images/h10-footer-shape.png'
import award1 from '/images/award-logo-white-1.webp'
import award2 from '/images/award-logo-white-2.webp'

// videos
import HeroVid from '/videos/h10-banner-videio.mp4'

const navItems = [
  { name: 'Home', link: '#', dropdown: false },
  { name: 'About', link: '#', dropdown: false },
  { name: 'Skills', link: '#', dropdown: false },
  { name: 'Projects', link: '#', dropdown: false },
  { name: 'Contact', link: '#', dropdown: false }
]

const ourSolutions = [
  { title: 'Learn React Basics', icon: RiBarChartFill, des: 'Simple components, props, and state after 1st week of study.' },
  { title: 'Build Reusable UI', icon: RiUserCommunityFill, des: 'A small set of cards and buttons for practice and iterative refining.' },
  { title: 'Deploy Quickly', icon: RiVerifiedBadgeFill, des: 'A live demo version with Vite and Netlify for easy submission.' }
]

const marquee = [
  { text: 'React', img: marquee1 },
  { text: 'JSX', img: marquee2 },
  { text: 'Components', img: marquee1 },
  { text: 'Hooks', img: marquee2 }
]

const processCards = [
  { title: 'Start New Project', icon: RiStackedChartLine, des: 'Create a Vite app and clean up starter files.' },
  { title: 'Add Components', icon: RiGlobalLine, des: 'Build sections like header, hero, and cards for practice.' },
  { title: 'Add Styles', icon: RiCheckboxCircleLine, des: 'Use CSS to make it look polished with a different color theme.' }
]

const projectsCategories = ['All', 'Side Project', 'Study', 'Fun', 'Mini-app']

const projects = [
  { title: 'Recipe Finder App', tag: 'Study', img: project1 },
  { title: 'Weather Dashboard', tag: 'Side Project', img: project2 },
  { title: 'Todo List', tag: 'Mini-app', img: project3 },
  { title: 'Blog UI', tag: 'Fun', img: project4 }
]

const clients = [c1, c2, c3]

const servicesFooter = [
  { title: 'Code Review', url: '#' },
  { title: 'React Learning', url: '#' },
  { title: 'Design Practice', url: '#' },
  { title: 'Deploy Guide', url: '#' }
]

const resourcesFooter = [
  { title: 'Contact us', url: '#' },
  { title: 'Team Member', url: '#' },
  { title: 'Recognitions', url: '#' },
  { title: 'Careers', url: '#', badge: true },
  { title: 'News', url: '#' },
  { title: 'Feedback', url: '#' }
]

export { logoDark, logoLight, awardRoundedText, aboutBanner, processGlow, footerShape, award1, award2, HeroVid, navItems, ourSolutions, marquee, clients, processCards, projectsCategories, projects, servicesFooter, resourcesFooter }
