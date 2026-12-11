import { useState } from 'react'
import FruitsStoreContainer from './Fruits/FruitsStoreContainer'
import UtilityStoreBaseContainer from './Utility/UtilityStoreBaseContainer'
import StatisticsStoreBaseContainer from './Statistics/StatisticsStoreBaseContainer'
import PrestigeBaseContent from './Prestiges/PrestigeBaseContent'
import './Styles/StoreBaseContent.css'
import FlowersStoreBaseContainer from './Flowers/FlowersStoreBaseContainer'
import ShopContainerBase from './Shop/ShopContainer'
import DebugMenu from './Debug/DebugMenu'

export default function StoreBaseContent({visible}) {

	var [storeContainer, setStoreContainer] = useState((<FruitsStoreContainer/>))

  	return (
	<div style={{display: (visible? 'inline' :'none')}}>
		<div className={'BaseControl'}>
			<div className={'TabControl'} >
				<div className={'TabButton'} onClick={() => setStoreContainer(<FruitsStoreContainer/>)}>Fruits</div>
				<div className={'TabButton'} onClick={() => setStoreContainer(<FlowersStoreBaseContainer/>)}>Flowers</div>
				<div className={'TabButton'} onClick={() => setStoreContainer(<UtilityStoreBaseContainer/>)}>Utility</div>
				<div className={'TabButton'} onClick={() => setStoreContainer(<StatisticsStoreBaseContainer/>)}>Statistics</div>
				<div className={'TabButton'} onClick={() => setStoreContainer(<ShopContainerBase/>)}>Shop</div>
				<div className={'TabButton'} onClick={() => setStoreContainer(<PrestigeBaseContent/>)}>Prestigie</div>
				<div className={'TabButton'} style={{display: (import.meta.env.DEV? 'flex' :'none')}} onClick={() => setStoreContainer(<DebugMenu/>)}>Debug</div>
			</div>
			{storeContainer}
		</div>
		
	</div>
  )
}

