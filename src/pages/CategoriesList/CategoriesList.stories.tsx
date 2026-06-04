import type { Meta, StoryObj } from '@storybook/react-vite';

import { CategoriesList } from './CategoriesList';

const meta: Meta<typeof CategoriesList> = {
  title: 'Pages/CategoriesList',
  component: CategoriesList
};

export default meta;

type Story = StoryObj<typeof CategoriesList>;

const style = {
  height: '4000px',
  overflow: 'scroll'
};

const render = () => {
  return (
    <div style={style}>
      <p style={style}>CategoriesList</p>
      <CategoriesList />
    </div>
  );
};

export const Default: Story = {
  render: render
};
