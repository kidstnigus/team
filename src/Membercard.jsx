function MemberCard({ name, role, photo, bio }) {
return (
<div className="bg-white shadow-lg rounded-2xl p-4 w-64 text-center">
<img
src={photo}
alt={name}
className="w-24 h-24 mx-auto rounded-full object-cover mb-3"
/>
<h2 className="text-lg font-semibold">{name}</h2>
<p className="text-sm text-gray-500">{role}</p>
<p className="text-sm mt-2">{bio}</p>
</div>
);
}
export default MemberCard;