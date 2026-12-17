import AttractionCard from "./AttractionCard";

function AttractionList({ attractions, onTagSelect }) {
  if (attractions.length === 0) {
    return (
      <p className="mt-16 text-center text-gray-500">ไม่พบสถานที่ท่องเที่ยว</p>
    );
  }

  return (
    <section className="mt-8">
      {attractions.map((attraction) => (
        <AttractionCard
          key={attraction.eid}
          attraction={attraction}
          onTagSelect={onTagSelect}
        />
      ))}
    </section>
  );
}

export default AttractionList;
