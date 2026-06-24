import { Tabs } from "expo-router";
import TabBar from "../../components/tabBar";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={(props) => {
        const currentRoute = props.state.routes[props.state.index].name;
        if (currentRoute !== "home") return null;
        return <TabBar {...props} />;
      }}
    >
      <Tabs.Screen name="home" />
      <Tabs.Screen name="order" />
      <Tabs.Screen name="track" />
    </Tabs>
  );
}
