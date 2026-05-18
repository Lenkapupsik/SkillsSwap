import type { Meta, StoryObj } from '@storybook/react-vite';
import { SelectInput } from './SelectInput';

const cities = [
  { id: 1, name: 'Москва' },
  { id: 2, name: 'Санкт-Петербург' },
  { id: 3, name: 'Новосибирск' },
  { id: 4, name: 'Екатеринбург' },
  { id: 5, name: 'Казань' },
  { id: 6, name: 'Нижний Новгород' },
  { id: 7, name: 'Челябинск' },
  { id: 8, name: 'Самара' },
  { id: 9, name: 'Омск' },
  { id: 10, name: 'Ростов-на-Дону' },
  { id: 11, name: 'Уфа' },
  { id: 12, name: 'Красноярск' },
  { id: 13, name: 'Пермь' },
  { id: 14, name: 'Воронеж' },
  { id: 15, name: 'Волгоград' },
  { id: 16, name: 'Краснодар' },
  { id: 17, name: 'Саратов' },
  { id: 18, name: 'Тюмень' },
  { id: 19, name: 'Тольятти' },
  { id: 20, name: 'Ижевск' }
];

const meta: Meta<typeof SelectInput> = {
  title: 'shared/ui/SelectInput',
  component: SelectInput
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div style={{ width: 400 }}>
      <SelectInput label='Город' placeholder='Не указан' options={cities} />
    </div>
  )
};
