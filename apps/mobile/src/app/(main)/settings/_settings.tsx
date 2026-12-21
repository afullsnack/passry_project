import { Button, Screen, Text } from "@/components"
import { ThemedStyle } from "@/theme"
import { useAppTheme } from "@/utils/useAppTheme"
import { useState } from "react"
import { ViewStyle, View, useWindowDimensions, Alert } from "react-native"
import { TabView } from "reanimated-tab-view"

function Account() {
  return (
    <View style={{ backgroundColor: "red", paddingTop: 100 }}>
      <Text style={{ color: "White", fontSize: 28 }} text="Account tab" />
      <Button text="Click me" onPress={() => Alert.alert("You just clicked haha!!!")} />
    </View>
  )
}
function Preferences() {
  return (
    <View style={{ paddingTop: 100, flex: 1 }}>
      <Text text="Preferences tab" />
    </View>
  )
}
function Payment() {
  return (
    <View style={{ paddingTop: 100 }}>
      <Text text="Payment tab" />
    </View>
  )
}

const renderScene = ({ route }: any) => {
  switch (route.key) {
    case "account":
      return <Account />
    case "preferences":
      return <Preferences />
    case "payment":
      return <Payment />
    default:
      return null
  }
}

export default function SettingsScreen() {
  const { themed } = useAppTheme()
  const [index, setIndex] = useState(0)
  const [routes] = useState([
    { key: "account", title: "Account" },
    { key: "preferences", title: "Preferences" },
    { key: "payment", title: "Payment" },
  ])
  const layout = useWindowDimensions()
  return (
    <Screen safeAreaEdges={["top"]} contentContainerStyle={themed($container)}>
      <View style={themed($screenContainer)}>
        <Header title="Settings" />
        <TabView
          navigationState={{ index, routes }}
          renderScene={renderScene}
          onIndexChange={setIndex}
          initialLayout={{ tabView: { width: layout.width, height: layout.height } }}
          renderMode="windowed"
          sceneContainerGap={10}
          sceneContainerStyle={{ flex: 1 }}
          swipeEnabled={false}
        />
        {/*<Button text="Click me" onPress={() => console.log("You just clicked haha!!!")} />*/}
      </View>
    </Screen>
  )
}

function Header({ title }: { title: string }) {
  return (
    <View>
      <Text preset="subheading" text={title} />
    </View>
  )
}

const $container: ThemedStyle<ViewStyle> = ({ colors }) => ({
  flex: 1,
  backgroundColor: colors.background,
})

const $screenContainer: ThemedStyle<ViewStyle> = ({}) => ({
  flexShrink: 1,
  flexGrow: 1,
  flexBasis: "60%",
  justifyContent: "center",
  // paddingHorizontal: spacing.md,
})
