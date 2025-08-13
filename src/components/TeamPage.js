'use client';

import TeamCard from './TeamCard';
import './TeamPage.css';

const TeamPage = () => {
  // Sample team data - you can modify this to add more team members
  const teamMembers = [
    {
      id: 1,
      name: "Groot",
      title: "Tree",
      image: "/images/groot0.png",
      socialLinks: {
        twitter: "#",
        linkedin: "#",
        github: "#"
      }
    },
    {
      id: 2,
      name: "Groot",
      title: "Tree",
      image: "/images/groot0.png",
      socialLinks: {
        twitter: "#",
        linkedin: "#",
        github: "#"
      }
    },
    {
      id: 3,
      name: "Groot",
      title: "Tree",
      image: "/images/groot0.png",
      socialLinks: {
        twitter: "#",
        linkedin: "#",
        github: "#"
      }
    },
    {
      id: 4,
      name: "Groot",
      title: "Tree",
      image: "/images/groot0.png",
      socialLinks: {
        twitter: "#",
        linkedin: "#",
        github: "#"
      }
    },
    {
      id: 5,
      name: "Groot",
      title: "Tree",
      image: "/images/groot0.png",
      socialLinks: {
        twitter: "#",
        linkedin: "#",
        github: "#"
      }
    },
    {
      id: 6,
      name: "Groot",
      title: "Tree",
      image: "/images/groot0.png",
      socialLinks: {
        twitter: "#",
        linkedin: "#",
        github: "#"
      }
    },
    {
      id: 7,
      name: "Groot",
      title: "Tree",
      image: "/images/groot0.png",
      socialLinks: {
        twitter: "#",
        linkedin: "#",
        github: "#"
      }
    },
    {
      id: 8,
      name: "Groot",
      title: "Tree",
      image: "/images/groot0.png",
      socialLinks: {
        twitter: "#",
        linkedin: "#",
        github: "#"
      }
    },
    {
      id: 9,
      name: "Groot",
      title: "Tree",
      image: "/images/groot0.png",
      socialLinks: {
        twitter: "#",
        linkedin: "#",
        github: "#"
      }
    },
    {
      id: 10,
      name: "Groot",
      title: "Tree",
      image: "/images/groot0.png",
      socialLinks: {
        twitter: "#",
        linkedin: "#",
        github: "#"
      }
    },
    {
      id: 11,
      name: "Groot",
      title: "Tree",
      image: "/images/groot0.png",
      socialLinks: {
        twitter: "#",
        linkedin: "#",
        github: "#"
      }
    },
    {
      id: 12,
      name: "Groot",
      title: "Tree",
      image: "/images/groot0.png",
      socialLinks: {
        twitter: "#",
        linkedin: "#",
        github: "#"
      }
    }
  ];

  // Function to chunk the team members into rows of 3
  const chunkArray = (array, chunkSize) => {
    const chunks = [];
    for (let i = 0; i < array.length; i += chunkSize) {
      chunks.push(array.slice(i, i + chunkSize));
    }
    return chunks;
  };

  const teamRows = chunkArray(teamMembers, 3);

  return (
    <div className="team-page">
      <h1 className="team-header">OUR TEAM</h1>
      <div className="cards-wrapper">
        {teamRows.map((row, rowIndex) => (
          <div key={rowIndex} className="card-container">
            {row.map((member) => (
              <TeamCard
                key={member.id}
                name={member.name}
                title={member.title}
                image={member.image}
                socialLinks={member.socialLinks}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeamPage;
