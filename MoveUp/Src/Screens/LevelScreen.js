import OnboardingStep from '../Components/OnboardingStep';

const options = [
  { id: 'beginner', icon: '🌱', label: 'Iniciante' },
  { id: 'intermediate', icon: '🏃', label: 'Intermediário' },
  { id: 'advanced', icon: '🏆', label: 'Avançado' },
];

export default function LevelScreen({ navigation }) {
  return (
    <OnboardingStep
      navigation={navigation}
      step={2}
      title="Qual é seu nível?"
      subtitle="Assim ajustamos a intensidade dos treinos."
      options={options}
      nextRoute="Frequency"
      field="level"
    />
  );
}