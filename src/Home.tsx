import { useEffect } from "react";

const Home = () => {
  useEffect(() => {
    const H = (window as any).H;
    if (!H) {
      console.error("HERE Maps library not loaded!");
      return;
    }

    const platform = new H.service.Platform({
      apikey: "H1eyT4Md4Ts8MF_psSbuxMW3BMahALxbBnIWf1I1fdg",
    });

    const defaultLayers = platform.createDefaultLayers();

    const map = new H.Map(
      document.getElementById("map")!,
      defaultLayers.vector.normal.map,
      {
        zoom: 10,
        center: { lat: 50.4501, lng: 30.5234 }, // Киев
      }
    );

    new H.mapevents.Behavior(new H.mapevents.MapEvents(map));
    H.ui.UI.createDefault(map, defaultLayers);

    const marker = new H.map.Marker({ lat: 50.4501, lng: 30.5234 });
    map.addObject(marker);

    // Очищаем карту при размонтировании компонента
    return () => {
      map.dispose();
    };
  }, []);

  return (
    <div
      id="map"
      style={{
        width: "100%",   // на всю ширину
        height: "100vh", // на всю высоту видимой части окна
      }}
    ></div>
  );
};

export default Home;




