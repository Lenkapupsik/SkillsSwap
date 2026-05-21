import type {
  Meta,
  StoryObj
} from '@storybook/react-vite';

import { Overlay } from './Overlay';

const meta: Meta<typeof Overlay> = {
  title: 'Shared/Overlay',
  component: Overlay,
  tags: ['autodocs']
};

export default meta;

type Story = StoryObj<typeof Overlay>;

export const Default: Story = {
  render: () => (
    <div
      style={{
        width: '100vw',
        height: '100vh'
      }}
    >
      <Overlay onClick={() => {}} />
    </div>
  )
};
