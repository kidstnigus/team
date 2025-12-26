
import MemberCard  from "./Membercard";
function Team() {
  const members = [
    {
      id: 1,
      name: "some one",
      role: "Frontend Developer",
      photo: "https://via.placeholder.com/150",
      bio: "Loves building beautiful user interfaces."
    },
    {
      id: 2,
      name: "Someone",
      role: "Backend Developer",
      photo: "https://via.placeholder.com/150",
      bio: "Enjoys working with APIs and databases."
    },
    {
      id: 3,
      name: "Kidst Nigus",
      role: "UI/UX Designer",
      photo: "https://via.placeholder.com/150",
      bio: "Passionate about clean and simple design."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold text-center mb-6">Our Team</h1>
      <div className="flex flex-wrap justify-center gap-6">
        {members.map(member => (
          <MemberCard
            key={member.id}
            name={member.name}
            role={member.role}
            photo={member.photo}
            bio={member.bio}
          />
        ))}
      </div>
    </div>
  );
}

export default Team;
