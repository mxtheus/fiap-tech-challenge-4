import { NavigationContainer } from "@react-navigation/native";

import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SafeAreaProvider } from "react-native-safe-area-context";
import ErrorBoundary from "./src/components/ErrorBoundary";
import { AuthProvider, useAuth } from "./src/context/AuthContext";
import AdminPage from "./src/screens/AdminPage";
import ChangePasswordPage from "./src/screens/ChangePasswordPage";
import CreatePostPage from "./src/screens/CreatePostPage";
import CreateUserPage from "./src/screens/CreateUserPage";
import EditPostPage from "./src/screens/EditPostPage";
import EditUserPage from "./src/screens/EditUserPage";
import HomePage from "./src/screens/HomePage";
import LoginPage from "./src/screens/LoginPage";
import PostPage from "./src/screens/PostPage";
import ProfilePage from "./src/screens/ProfilePage";
import RegisterPage from "./src/screens/RegisterPage";
import UsersPage from "./src/screens/UsersPage";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function AppTabs() {
  const { user } = useAuth();

  return (
    <Tab.Navigator screenOptions={{ headerTitleAlign: "center" }}>
      <Tab.Screen
        name="Home"
        component={HomePage}
        options={{
          title: "Posts",
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="home"
              size={size}
              color={color}
            />
          )
        }}
      />

      {user?.role === "teacher" && (
        <>
          <Tab.Screen
            name="CreatePost"
            component={CreatePostPage}
            options={{
              title: "Criar Post",
              headerShown: false,
              tabBarIcon: ({ color, size }) => (
                <Ionicons
                  name="add-circle"
                  size={size}
                  color={color}
                />
              )
            }}
          />

          <Tab.Screen
            name="Admin"
            component={AdminPage}
            options={{
              title: "Administração",
              headerShown: false,
              tabBarIcon: ({ color, size }) => (
                <Ionicons
                  name="settings"
                  size={size}
                  color={color}
                />
              )
            }}
          />

          <Tab.Screen
            name="Users"
            component={UsersPage}
            options={{
              title: "Usuários",
              headerShown: false,
              tabBarIcon: ({ color, size }) => (
                <Ionicons
                  name="people"
                  size={size}
                  color={color}
                />
              )
            }}
          />
        </>
      )}

      <Tab.Screen
        name="Profile"
        component={ProfilePage}
        options={{
          title: "Perfil",
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="person-circle"
              size={size}
              color={color}
            />
          )
        }}
      />
    </Tab.Navigator>
  )
}

function RootNavigator() {
  const { isAuthenticated } = useAuth();

  return (
    <Stack.Navigator screenOptions={{ headerTitleAlign: "center" }}>
      {!isAuthenticated ? (
        <>
          <Stack.Screen
            name="Login"
            component={LoginPage}
            options={{
              title: "Login",
              headerShown: false
            }}
          />

          <Stack.Screen
            name="Register"
            component={RegisterPage}
            options={{
              title: "Criar Conta",
              headerShown: false
            }}
          />
        </>
      ) : (
        <>
          <Stack.Screen
            name="Main"
            component={AppTabs}
            options={{
              headerShown: false
            }}
          />

          <Stack.Screen
            name="Post"
            component={PostPage}
            options={{
              title: "Post"
            }}
          />

          <Stack.Screen
            name="EditPost"
            component={EditPostPage}
            options={{
              title: "Editar Post"
            }}
          />

          <Stack.Screen
            name="CreateUser"
            component={CreateUserPage}
            options={{
              title: "Novo Usuário"
            }}
          />

          <Stack.Screen
            name="EditUser"
            component={EditUserPage}
            options={{
              title: "Editar Usuário"
            }}
          />

          <Stack.Screen
            name="ChangePassword"
            component={ChangePasswordPage}
            options={{
              title: "Alterar Senha"
            }}
          />
        </>
      )}
    </Stack.Navigator>
  )
}

export default function App() {
  return (
    <ErrorBoundary>
      <SafeAreaProvider>
        <AuthProvider>
          <NavigationContainer>
            <RootNavigator />
          </NavigationContainer>
        </AuthProvider>
      </SafeAreaProvider>
    </ErrorBoundary>
  )
}