import Link from 'next/link';

interface Meal {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strInstructions: string;
}

interface MealApiResponse {
  meals: Meal[] | null;
}

async function getMeals(): Promise<Meal[]> {
  try {
    const res = await fetch('https://www.themealdb.com/api/json/v1/1/search.php?f=a');
    
    if (!res.ok) {
      throw new Error('Gagal mengambil data');
    }

    const data: MealApiResponse = await res.json();
    return data.meals || [];
    
  } catch (error) {
    console.error(error);
    return [];
  }
}

export default async function ExplorePage() {
  const meals = await getMeals();

  return (
    <main className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Eksplorasi Resep dari API</h2>
        <Link href="/" className="btn btn-secondary">
          &laquo; Kembali ke Koleksi Saya
        </Link>
      </div>

      <div className="row">
        {meals.length === 0 ? (
          <p>Gagal memuat resep dari API.</p>
        ) : (
          meals.map((meal) => (
            <div className="col-md-4 mb-3" key={meal.idMeal}>
              <div className="card h-100">
                <img src={meal.strMealThumb} className="card-img-top" alt={meal.strMeal} />
                <div className="card-body">
                  <h5 className="card-title">{meal.strMeal}</h5>
                  <p className="card-text">
                    {meal.strInstructions.substring(0, 100)}...
                  </p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </main>
  );
}