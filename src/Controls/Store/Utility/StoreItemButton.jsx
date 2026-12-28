export default function StoreItemButton({ Icon, ItemName, onClick, SpriteX = 0, SpriteY = 0 }) {

  return (
	<div onClick={onClick} className={'StoreButton'}>
		<img src={Icon} width={32} height={32} alt="Descrição da imagem" style={{ imageRendering: 'pixelated', scale: '2', objectFit: 'none', objectPosition: `${-SpriteX}px ${-SpriteY}px` }}  />
		<div style={{textAlign:'center', fontSize:'xx-large'}}>{ItemName}</div>
	</div>
  )
}