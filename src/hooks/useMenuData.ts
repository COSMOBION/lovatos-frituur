import { useState, useEffect } from "react";
import Papa from "papaparse";

export interface MenuItem {
  id: string;
  category: string;
  name: string;
  description: string;
  price_min: number;
  price_max: number;
  vegan: boolean;
  vegetarian: boolean;
  popular?: boolean;
}

const CSV_FILES = [
  "/data/frietjes.csv",
  "/data/snacks.csv",
  "/data/burgers.csv",
  "/data/broodjes.csv",
  "/data/vegan.csv",
  "/data/sauzen.csv",
];

export function useMenuData() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      try {
        const fetchPromises = CSV_FILES.map(async (file) => {
          const response = await fetch(file);
          if (!response.ok) {
            console.warn(`Could not load ${file}`);
            return [];
          }
          const csvText = await response.text();
          
          return new Promise<MenuItem[]>((resolve) => {
            Papa.parse(csvText, {
              header: true,
              skipEmptyLines: true,
              complete: (results) => {
                const parsedItems = results.data.map((row: any, index) => ({
                  id: `${file}-${index}`,
                  category: row.category || "Overig",
                  name: row.name || "",
                  description: row.description || "",
                  price_min: parseFloat(row.price_min) || 0,
                  price_max: parseFloat(row.price_max) || 0,
                  vegan: row.vegan?.toLowerCase() === "true",
                  vegetarian: row.vegetarian?.toLowerCase() === "true",
                  popular: Math.random() > 0.85, // Randomly assign popular for demo
                }));
                resolve(parsedItems);
              }
            });
          });
        });

        const allResults = await Promise.all(fetchPromises);
        const allItems = allResults.flat();
        
        setItems(allItems);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError("Failed to load menu data");
        setLoading(false);
      }
    }

    loadData();
  }, []);

  return { items, loading, error };
}
