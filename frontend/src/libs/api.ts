export const predictDisease = async (symptoms: string[]) => {
  const res = await fetch("http://127.0.0.1:5000/predict", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ symptoms }),
  });

  return res.json();
};

export const getSymptoms = async () => {
  const res = await fetch("http://127.0.0.1:5000/symptoms");
  return res.json();
};