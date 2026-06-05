import { useDispatch, useSelector } from 'react-redux';
import { Button } from '../../shared/ui/Button/Button';
import { CardCatalog } from '../../widgets/CardCatalog/CardCatalog';
import { type TUser } from '../../widgets/FiltersPanel';

import { useNavigate } from 'react-router-dom';
import { Sort } from '../../shared/assets/icons';

import {
  getFilteredUsersSort,
  setFilteredUsersSort
} from '../../features/user/userSlice';
import type { AppDispatch } from '../../app/store';

type SearchResultInterfaceProps = {
  users: TUser[];
};

export const SearchResultInterface = ({
  users
}: SearchResultInterfaceProps) => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const currentSort = useSelector(getFilteredUsersSort);

  const handleSortNewest = () => {
    const nextSort = currentSort === 'date' ? null : 'date';
    dispatch(setFilteredUsersSort(nextSort));
  };

  return (
    <div>
      <CardCatalog
        key={`${currentSort ?? 'default'}-${users.map((user) => user.id).join('-')}`}
        title={`Подходящие предложения: ${users.length > 0 ? users.length : 0}`}
        direction='vertical'
        users={users}
        isInfinite={true}
        initialItemCount={9}
        onDetails={(id) => {
          navigate(`/skill/${id}`);
        }}
      >
        <Button type='button' variant='tertiary' onClick={handleSortNewest}>
          <Sort /> Сначала новые
        </Button>
      </CardCatalog>
    </div>
  );
};
