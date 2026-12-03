import OnboardingStep from '../Components/OnboardingStep';

const options = [
  { id: '2', icon: '2️⃣', label: '2 dias' },
  { id: '3', icon: '3️⃣', label: '3 dias' },
  { id: '4', icon: '4️⃣', label: '4 dias' },
  { id: '5', icon: '5️⃣', label: '5 ou mais' },
];

export default function FrequencyScreen({ navigation }) {
  return (
    <OnboardingStep
      navigation={navigation}
      step={3}
      title="Quantos dias por semana?"
      subtitle="Essa será sua meta de consistência."
      options={options}
      nextRoute="Welcome"
      field="frequency"
    />
  );
}