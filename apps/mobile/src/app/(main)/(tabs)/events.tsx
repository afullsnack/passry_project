import { Screen, Text } from "@/components"
import { ThemedStyle } from "@/theme"
import { useAppTheme } from "@/utils/useAppTheme"
import { useState } from "react"
import { useWindowDimensions, View, ViewStyle } from "react-native"

import { TabView } from "reanimated-tab-view"

function Account() {
  return (
    <View>
      <Text text="Account tab" />
    </View>
  )
}
function Preferences() {
  return (
    <View>
      <Text text="Preferences tab" />
    </View>
  )
}
function Payment() {
  return (
    <View>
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

const routes = [
  { key: "account", title: "Account" },
  { key: "preferences", title: "Preferences" },
  { key: "payment", title: "Payment" },
]

export default function FavoriteScreen() {
  const { themed } = useAppTheme()
  const [index, setIndex] = useState(0)
  const [_routes] = useState(routes)
  const layout = useWindowDimensions()
  return (
    <Screen safeAreaEdges={["top"]} contentContainerStyle={themed($container)}>
      <Text text="Events screen" />
      <TabView
        navigationState={{ index, routes: _routes }}
        renderScene={renderScene}
        onIndexChange={setIndex}
        initialLayout={{ tabView: { width: layout.width } }}
      />
    </Screen>
  )
}

const $container: ThemedStyle<ViewStyle> = ({ colors }) => ({
  flex: 1,
  backgroundColor: colors.background,
})
