import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import routes from './routes';
import { ProtectedRoute } from '../widgets/ProtectedRoute/ProtectedRpute';
import { ErrorMessage } from '../widgets/ErrorMessage/ErrorMessage';
import { SignIn } from '../features/auth/SingIn';
import { SkillPage } from '../pages/Skill';
import { MainCatalog } from '../pages/MainCatalog/MainCatalog';
import { CategoriesList } from '../pages/CategoriesList/CategoriesList';
import { useSelector } from 'react-redux';
import { getCategories } from '../features/skill/categoriesSlice';
import { getSubCategories } from '../features/skill/subCategoriesSlice';
import { SearchResult } from '../pages/SearchResult/SearchResult';
import { About } from '../pages/About/About';
import { AuthProposal } from '../features/authProposal/AuthProposal';
import { SwapProposal } from '../features/swapProposal/SwapProposal';
import { Profile } from '../widgets/Profile';
import { UserCabinet } from '../pages/Profile/UserCabinet';
import { Favorite } from '../pages/Favorite/Favorite';

export const AppRoutes = () => {
  const categories = useSelector(getCategories).categories;
  const subcategories = useSelector(getSubCategories).subCategories;
  const navigate = useNavigate();
  const location = useLocation();
  const backgroundLocation = location.state?.background;

  return (
    <>
      <Routes location={backgroundLocation || location}>
        <Route path={routes.home} element={<MainCatalog />} />
        <Route path={routes.about} element={<About />} />
        <Route path={routes.search} element={<SearchResult />} />
        <Route
          path={routes.favorites}
          element={
            <ProtectedRoute>
              <Favorite />
            </ProtectedRoute>
          }
        />
        <Route path={routes.currentSkill}>
          <Route index element={<SkillPage />} />
          <Route
            path={routes.swapRequest}
            element={
              <ProtectedRoute>
                <SwapProposal />
              </ProtectedRoute>
            }
          />
        </Route>
        <Route path={routes.login}>
          <Route
            index
            element={
              <ProtectedRoute onlyUnAuth>
                <SignIn />
              </ProtectedRoute>
            }
          />
          <Route
            path={routes.loginRequest}
            element={
              <ProtectedRoute onlyUnAuth>
                <AuthProposal />
              </ProtectedRoute>
            }
          />
        </Route>
        {/* <Route path={routes.create}>
          <Route
            index
            element={
              <ProtectedRoute onlyUnAuth>
                <></> // Страница создания скилла
              </ProtectedRoute>
            }
          />
          <Route
            path={routes.skillPreview}
            element={
              <ProtectedRoute>
                <Modal onClose={() => navigate(-1)}>
                  <SkillPreview /> // Страница c проектом нового скилла
                </Modal>
              </ProtectedRoute>
            }
          />
          <Route
            path={routes.creationComplete}
            element={
              <ProtectedRoute>
                <Modal onClose={() => navigate(-1)}>
                  <></> // Успешное создание скилла
                </Modal>
              </ProtectedRoute>
            }
          />
        </Route>
        
        <Route
          path={routes.messages}
          element={
            <ProtectedRoute>
              <Modal onClose={() => navigate(-1)}>
                <MessageBoard /> // Страница c сообщениями
              </Modal>
            </ProtectedRoute>
          }
        /> */}
        <Route
          path={routes.profile}
          element={
            <ProtectedRoute>
              <UserCabinet />
            </ProtectedRoute>
          }
        />
        <Route
          path='*'
          element={
            <ErrorMessage
              code={404}
              onReport={() => {}}
              onHome={() => {
                navigate(routes.home);
              }}
            />
          }
        />
        // Страница 404
        <Route
          path='*'
          element={
            <ErrorMessage
              code={500}
              onReport={() => {}}
              onHome={() => {
                navigate(routes.home);
              }}
            />
          }
        />
        // Страница 500
      </Routes>
      {backgroundLocation && (
        <Routes>
          <Route path={routes.currentSkill} element={<SkillPage />} />

          <Route
            path={routes.allSkills}
            element={
              <CategoriesList
                categories={categories}
                subCategories={subcategories}
              />
            }
          />
        </Routes>
      )}
    </>
  );
};
