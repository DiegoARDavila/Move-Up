import OnboardingStep from '../Components/OnboardingStep';

const options = [
  { id: 'lose', icon: '🔥', label: 'Perder peso' },
  { id: 'gain', icon: '💪', label: 'Ganhar massa' },
  { id: 'health', icon: '❤️', label: 'Saúde geral' },
  { id: 'mobility', icon: '✨', label: 'Mobilidade' },
  { id: 'endurance', icon: '📈', label: 'Resistência' },
  { id: 'rehab', icon: '➕', label: 'Reabilitação' },
];

export default function ObjectiveScreen({ navigation }) {
  return (
    <OnboardingStep
      navigation={navigation}
      step={1}
      title="Qual é seu objetivo?"
      subtitle="Você pode mudar isso a qualquer momento."
      options={options}
      nextRoute="Level"
      field="goal"
    />
  );
}