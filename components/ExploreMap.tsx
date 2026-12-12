
"use client";

import { useState } from "react";
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Tooltip,
} from "react-leaflet";

type Place = {
  name: string;
  type: string;
  address: string;
  position: [number, number];
  description: string;
  image?: string;
  imageCredit?: string;
  imageSource?: string;
  website?: string;
};
const places: Place[] = [
  {
    name: "Médiathèque Jacques-Chirac",
    type: "Library",
    address: "Boulevard Gambetta, Troyes",
    position: [48.3014, 4.07204],
    description: "Public library, historical collections and cultural activities.",
    image: "https://static.apidae-tourisme.com/filestore/objets-touristiques/images/187/223/19193787.jpg",
imageCredit: "Aube Champagne Tourisme",
  },
  {
    name: "Université de Technologie de Troyes",
    type: "University",
    address: "12 Rue Marie Curie, Troyes",
    position: [48.26834, 4.06794],
    description: "University focused on engineering, technology and research.",

  },
  {
    name: "Médiathèque des Chartreux",
    type: "Library",
    address: "120 ter Avenue Édouard Herriot, Troyes",
    position: [48.2733, 4.08136],
    description: "Neighborhood library and learning resources.",
  },
  {
    name: "Médiathèque des Marots",
    type: "Library",
    address: "23 Rue Trouvassot, Troyes",
    position: [48.3079, 4.0496],
    description: "Neighborhood public library.",
  },
  {
    name: "Musée d’Art moderne",
    type: "Museum",
    address: "14 Place Saint-Pierre, Troyes",
    position: [48.2979, 4.0757],
    description: "Modern art collections, paintings, sculptures and a sculpture garden.",
    image: "https://www.sncf-connect.com/assets/styles/scale_max_width_961/public/media/2024-03/mam-salle.jpg?itok=c5jhhx7O",
imageCredit: "SNCF Connect",
website: "https://musees-troyes.com/musees/musee-dart-moderne/",
  },
  {
    name: "Musée des Beaux-Arts et d’Archéologie",
    type: "Museum",
    address: "Abbaye Saint-Loup, Rue de la Cité, Troyes",
    position: [48.3005, 4.0807],
    description: "Fine arts, archaeology and historical collections.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Troyes_-_Mus%C3%A9e_Saint-Loup_1.jpg/1280px-Troyes_-_Mus%C3%A9e_Saint-Loup_1.jpg",
imageCredit: "Olybrius · CC BY-SA 3.0",
imageSource: "https://commons.wikimedia.org/wiki/File:Troyes_-_Musée_Saint-Loup_1.jpg",
  },
  {
    name: "Muséum d’Histoire naturelle",
    type: "Museum",
    address: "Abbaye Saint-Loup, Rue de la Cité, Troyes",
    position: [48.3007, 4.081],
    description: "Natural history and scientific collections.",
  },
  {
    name: "Musée de la Renaissance en Champagne",
    type: "Museum",
    address: "4 Rue de Vauluisant, Troyes",
    position: [48.2969, 4.0748],
    description: "Renaissance art and heritage from the Champagne region.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Hotel_vauluisant_04279.jpg/1280px-Hotel_vauluisant_04279.jpg",
imageCredit: "G.Garitan · CC BY-SA 4.0",
imageSource: "https://commons.wikimedia.org/wiki/File:Hotel_vauluisant_04279.jpg",
  },
  {
    name: "Musée de la Maille",
    type: "Museum",
    address: "4 Rue de Vauluisant, Troyes",
    position: [48.2967, 4.0749],
    description: "History of knitting, fashion and textile industry.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Hotel_vauluisant_04279.jpg/1280px-Hotel_vauluisant_04279.jpg",
imageCredit: "G.Garitan · CC BY-SA 4.0",
imageSource: "https://commons.wikimedia.org/wiki/File:Hotel_vauluisant_04279.jpg",
  },
  {
    name: "Cité du Vitrail",
    type: "Museum",
    address: "31 Quai des Comtes de Champagne, Troyes",
    position: [48.2972, 4.0735],
    description: "Exhibitions dedicated to stained glass art and craftsmanship.",
   image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Cit%C3%A9_du_vitrail_2023_-_02.jpg/1280px-Cit%C3%A9_du_vitrail_2023_-_02.jpg",
imageCredit: "Chatsam · CC BY-SA 3.0",
imageSource: "https://commons.wikimedia.org/wiki/File:Cité_du_vitrail_2023_-_02.jpg",
  },
  {
    name: "Maison de l’Outil et de la Pensée Ouvrière",
    type: "Museum",
    address: "7 Rue de la Trinité, Troyes",
    position: [48.297, 4.073],
    description: "Traditional tools, craftsmanship and the history of trades.",
   image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Compasbd.jpg/1280px-Compasbd.jpg",
imageCredit: "Maison de l'Outil · CC BY-SA 3.0",
imageSource: "https://commons.wikimedia.org/wiki/File:Compasbd.jpg",
  },
  {
    name: "Passages – Centre d’Art Contemporain",
    type: "Art gallery",
    address: "9 Rue Jeanne d’Arc, Troyes",
    position: [48.296, 4.072],
    description: "Contemporary art exhibitions, artistic projects and workshops.",
  },
  {
    name: "Carré d’artistes",
    type: "Art gallery",
    address: "127 Rue Émile Zola, Troyes",
    position: [48.2978, 4.0746],
    description: "Contemporary art gallery featuring different artists and styles.",
  },
  {
    name: "Pallatisse",
    type: "Art gallery",
    address: "16 Rue de la Pierre, Troyes",
    position: [48.2985, 4.076],
    description: "Contemporary art gallery and temporary exhibitions.",
  },
  {
    name: "Galerie Éric Dumont",
    type: "Art gallery",
    address: "38 Rue Turenne, Troyes",
    position: [48.2984, 4.075],
    description: "Gallery dedicated to contemporary painting and sculpture.",
  },
  {
    name: "Maison du Boulanger",
    type: "Cultural center",
    address: "42 Rue Paillot de Montabert, Troyes",
    position: [48.2973, 4.0738],
    description: "Cultural programming, exhibitions and local events.",
  },
];

const categories = [
  "All",
  "Library",
  "Museum",
  "Art gallery",
  "University",
  "Cultural center",
];

export default function ExploreMap() {
  const [selectedCategory, setSelectedCategory] = useState("All");
const [searchQuery, setSearchQuery] = useState("");
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);
  const filteredPlaces = places.filter((place) => {
  const matchesCategory =
    selectedCategory === "All" || place.type === selectedCategory;

  const searchText =
    `${place.name} ${place.type} ${place.address} ${place.description}`.toLowerCase();

  const matchesSearch = searchText.includes(searchQuery.toLowerCase());

  return matchesCategory && matchesSearch;
});

  return (
    <div className="overflow-hidden rounded-3xl border border-[#252720]/15">
      <div className="bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold">
              Educational places in Troyes
            </h3>
            <p className="mt-1 text-xs text-[#77776E]">
              Discover places to learn, explore and create.
            </p>
          </div>

          <span className="rounded-full bg-[#EAE9E1] px-4 py-2 text-xs">
            {filteredPlaces.length} places
          </span>
        </div>
<div className="mt-5">
  <input
    type="text"
    value={searchQuery}
    onChange={(event) => setSearchQuery(event.target.value)}
    placeholder="Search museums, art, libraries, architecture..."
    className="w-full rounded-full border border-[#252720]/20 bg-[#F7F6F1] px-5 py-3 text-sm outline-none focus:border-[#B45D42]"
  />
</div>
        <div className="mt-5 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-4 py-2 text-xs transition ${
                selectedCategory === category
                  ? "bg-[#B45D42] text-white"
                  : "bg-[#EAE9E1] text-[#252720] hover:bg-[#DCD9CF]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <MapContainer
        center={[48.29, 4.067]}
        zoom={13}
        scrollWheelZoom={true}
        style={{ height: "480px", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {filteredPlaces.map((place) => (
          <CircleMarker
            key={place.name}
            center={place.position}
            radius={9}
              eventHandlers={{
    click: () => setSelectedPlace(place),
  }}
            pathOptions={{
              color: "#F7F6F1",
              weight: 3,
              fillColor: "#B45D42",
              fillOpacity: 1,
            }}
          >
            <Tooltip direction="top" offset={[0, -10]} opacity={1}>
  <div style={{ width: "220px" }}>
    {place.image ? (
      <img
        src={place.image}
        alt={place.name}
        style={{
          width: "100%",
          height: "110px",
          objectFit: "cover",
          borderRadius: "8px",
          marginBottom: "8px",
        }}
      />
    ) : (
      <div
        style={{
          height: "80px",
          background: "#EAE9E1",
          borderRadius: "8px",
          marginBottom: "8px",
        }}
      />
    )}

    <strong>{place.name}</strong>

    <p style={{ margin: "5px 0", color: "#B45D42" }}>
      {place.type}
    </p>

    <p style={{ margin: "5px 0", fontSize: "12px" }}>
      {place.description}
    </p>
  </div>
</Tooltip>
          </CircleMarker>
        ))}
      </MapContainer>

<div className="bg-[#F7F6F1] p-5">
  <div className="mb-5">
    <h3 className="text-xl font-semibold">Discover these places</h3>
    <p className="mt-1 text-sm text-[#77776E]">
      Explore educational and cultural spaces around the city.
    </p>
  </div>

  <div className="grid gap-4 sm:grid-cols-2">
    {filteredPlaces.map((place) => (
   <article
  key={place.name}
  onClick={() => setSelectedPlace(place)}
  className="cursor-pointer rounded-2xl border border-[#252720]/10 bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg"
>  
  {place.image ? (
    <img
      src={place.image}
      alt={place.name}
      className="mb-4 h-48 w-full rounded-xl object-cover"
    />
  ) : (
    <div className="mb-4 flex h-48 items-center justify-center rounded-xl bg-[#EAE9E1] text-sm text-[#77776E]">
      Photo coming soon
    </div>
  )}
        <span className="text-xs font-medium uppercase tracking-wider text-[#B45D42]">
          {place.type}
        </span>

        <h4 className="mt-2 text-lg font-semibold">{place.name}</h4>

        <p className="mt-2 text-sm text-[#77776E]">
          {place.description}
        </p>
        {place.imageCredit && (
  <p className="mt-1 text-[10px] text-[#99998F]">
    Photo: {place.imageCredit}
  </p>
)}

        <p className="mt-3 text-xs text-[#77776E]">
          {place.address}
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
              place.address + ", Troyes, France"
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#B45D42] px-4 py-2 text-xs text-white hover:opacity-90"
          >
            Get directions ↗
          </a>

          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              place.name + ", " + place.address + ", Troyes, France"
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#EAE9E1] px-4 py-2 text-xs text-[#252720] hover:bg-[#DCD9CF]"
          >
            View on Google Maps ↗
          </a>
        </div>
      </article>
    ))}
  </div>
</div>
{selectedPlace && (
  <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/50 p-4">
    <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-[#F7F6F1] shadow-2xl">

      <button
        onClick={() => setSelectedPlace(null)}
        className="absolute right-4 top-4 z-10 rounded-full bg-white px-4 py-2 text-sm shadow"
      >
        ✕ Close
      </button>

      {selectedPlace.image ? (
        <img
          src={selectedPlace.image}
          alt={selectedPlace.name}
          className="h-64 w-full object-cover"
        />
      ) : (
        <div className="flex h-64 items-center justify-center bg-[#EAE9E1] text-sm text-[#77776E]">
          Photo coming soon
        </div>
      )}

      <div className="p-7">
        <span className="text-xs font-medium uppercase tracking-widest text-[#B45D42]">
          {selectedPlace.type}
        </span>

        <h2 className="mt-3 text-3xl font-semibold">
          {selectedPlace.name}
        </h2>

        <p className="mt-4 text-sm leading-7 text-[#77776E]">
          {selectedPlace.description}
        </p>

        <div className="mt-6 border-t border-[#252720]/15 pt-5">
          <p className="text-xs uppercase tracking-widest text-[#B45D42]">
            Location
          </p>
          <p className="mt-2 text-sm">{selectedPlace.address}, Troyes, France</p>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
              selectedPlace.address + ", Troyes, France"
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#B45D42] px-5 py-3 text-sm text-white"
          >
            Get directions ↗
          </a>

          {selectedPlace.website && (
            <a
              href={selectedPlace.website}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-white px-5 py-3 text-sm text-[#252720]"
            >
              Official website ↗
            </a>
          )}
        </div>
      </div>
    </div>
  </div>
)}
      <div className="bg-white p-4 text-xs text-[#77776E]">
        Map data © OpenStreetMap contributors. Initial directory for
        demonstration. Verify coordinates and venue details before publication.
      </div>
    </div>
  );
}
