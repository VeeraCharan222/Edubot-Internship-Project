type EventProps = {
  title: string;
  location: string;
  date: string;
};

export default function EventCard({ title, location, date }: EventProps) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-xl hover:shadow-2xl transform transition-all duration-300 w-full max-w-sm">
      <div className="p-5">
        <h2 className="text-xl font-semibold text-indigo-700 mb-1">{title}</h2>
        <p className="text-sm text-gray-600">{location}</p>
        <p className="text-sm text-gray-500 mt-1">{new Date(date).toDateString()}</p>
      </div>
    </div>
  );
}
