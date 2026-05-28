import type { Meta, StoryObj } from '@storybook/react-vite';
import { CommonForm } from './CommonForm';

const meta: Meta<typeof CommonForm> = {
  title: 'Widgets/CommonForm',
  component: CommonForm,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered'
  }
};

const Content = () => {
  return (
    <div
      style={{
        width: '80%',
        height: '80%',
        backgroundColor: 'red'
      }}
    ></div>
  );
};

const img = {
  src: '../../../src/shared/assets/images/light-bulb.png',
  alt: 'user_info'
};

export default meta;

type Story = StoryObj<typeof CommonForm>;

export const Default: Story = {
  render: () => (
    <CommonForm
      title='Добро пожаловать в SkillSwap!'
      description='Присоединяйтесь к SkillSwap и обменивайтесь знаниями и навыками с другими людьми'
      img={img}
      totalSteps={3}
      currentStep={1}
    >
      <Content />
    </CommonForm>
  )
};
