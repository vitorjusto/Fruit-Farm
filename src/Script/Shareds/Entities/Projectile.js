export default class Projectile
{
	/**
	 * @param {number} x - posição inicial X
	 * @param {number} y - posição inicial Y
	 * @param {object} target - alvo a ser seguido (precisa ter X e Y)
	 * @param {HTMLImageElement} spriteSheet - frames de 32x32, lidos da esquerda para a direita e de cima para baixo
	 * @param {function} onHit - chamado quando o projétil acerta o alvo
	 * @param {object} options
	 * @param {number} options.speed - velocidade em px/s
	 * @param {number} options.turnRate - taxa máxima de giro em rad/s
	 * @param {number} options.hitRadius - distância para considerar que acertou
	 * @param {number} options.frameDuration - duração de cada frame da animação em segundos
	 */
	constructor(context, x, y, target, spriteSheet, onHit, { speed = 800, turnRate = 400, hitRadius = 8, frameDuration = 0.2 } = {})
	{
		this.context = context
		this.X = x
		this.Y = y
		this.target = target
		this.spriteSheet = spriteSheet
		this.onHit = onHit

		this.speed = speed
		this.turnRate = turnRate
		this.hitRadius = hitRadius
		this.angle = Math.atan2(target.Y - y, target.X - x) // direção atual

		this.frameDuration = frameDuration
		this.animationCooldown = frameDuration
		this.frame = 0

		this.queueDespawn = false
	}

	Update(deltaTime)
	{
		if(this.target.queueDespawn)
			this.queueDespawn = true

		if(this.queueDespawn)
			return

		this.Animate(deltaTime)
		this.Draw()
		this.Move(deltaTime)

		if(this.GetTargetDistance() <= this.hitRadius)
		{
			this.queueDespawn = true
			this.onHit()
		}
	}

	Move(deltaTime)
	{
		// ângulo desejado: direção do projétil até o alvo
		const desired = Math.atan2(this.target.Y - this.Y, this.target.X - this.X)

		// diferença de ângulo normalizada para [-PI, PI] (menor caminho de giro)
		const diff = Math.atan2(Math.sin(desired - this.angle), Math.cos(desired - this.angle))

		// limita o giro por frame; use Infinity em turnRate para seguir sem curva
		const maxTurn = this.turnRate * deltaTime
		this.angle += Math.max(-maxTurn, Math.min(maxTurn, diff))

		// avança na direção atual, sem passar do alvo
		const step = Math.min(this.speed * deltaTime, this.GetTargetDistance())
		this.X += Math.cos(this.angle) * step
		this.Y += Math.sin(this.angle) * step
	}

	GetTargetDistance()
	{
		return Math.hypot(this.target.X - this.X, this.target.Y - this.Y)
	}

	Animate(deltaTime)
	{
		this.animationCooldown -= deltaTime

		if(this.animationCooldown <= 0)
		{
			this.frame += 1
			this.animationCooldown = this.frameDuration
		}
	}

	Draw()
	{
		if(!this.spriteSheet.naturalWidth)// imagem ainda não carregada
			return

		const columns = this.spriteSheet.naturalWidth / 32
		const rows = this.spriteSheet.naturalHeight / 32
		const frame = this.frame % (columns * rows)

		const sx = (frame % columns) * 32
		const sy = Math.floor(frame / columns) * 32

		this.context.save()
		this.context.translate(this.X + 32, this.Y + 32)
		this.context.scale(Math.cos(this.angle) < 0? -1: 1, 1)// espelha quando vai para a esquerda
		this.context.drawImage(this.spriteSheet, sx, sy, 32, 32, -32, -32, 64, 64)
		this.context.restore()
	}
}
