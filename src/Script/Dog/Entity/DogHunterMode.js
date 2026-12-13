import { gameManager } from "../../../App";


export default class DogHunterMode
{
	cooldown = 0;
	maxCooldown = 3;

	projs = []

	X
	y
	constructor(context, x, y)
	{
		this.context = context;
		this.X = x;
		this.Y = y
	}
	Update(deltaTime, isDogOnCooldown)
	{
		if(isDogOnCooldown)
		{
			
			this.cooldown += deltaTime;

			if(this.cooldown > this.maxCooldown)
			{
				this.cooldown = 0;

				var birds = gameManager.BirdManager.Birds

				if(birds.length > 0)
					this.projs.push(new Projectile(this.context, this.X, this.Y, birds[Math.floor(Math.random() * birds.length)]))
			}

		}
		this.projs.forEach(element => {
			element.update(deltaTime)
		});

		this.projs = this.projs.filter(n => !n.queueDespawn);
	}
}

export class Projectile {
  /**
   * @param {number} x - posição inicial X
   * @param {number} y - posição inicial Y
   * @param {Target} target - alvo a ser seguido (precisa ter x e y)
   * @param {object} options
   * @param {number} options.speed - velocidade em px/s
   * @param {number} options.turnRate - taxa máxima de giro em rad/s
   * @param {number} options.hitRadius - distância para considerar que acertou
   */
  constructor(context, x, y, target, { speed = 800, turnRate = 400, hitRadius = 8 } = {}) {
	this.context = context;
    this.x = x;
    this.y = y;
    this.target = target;
    this.speed = speed;
    this.turnRate = turnRate;
    this.hitRadius = hitRadius;
    this.angle = Math.atan2(target.Y - y, target.X - x); // direção atual
    this.active = true;
  }

  update(dt) {
    if (!this.active) return;

	this.draw();
    // ângulo desejado: direção do projétil até o alvo
    const desired = Math.atan2(this.target.Y - this.y, this.target.X - this.x);

    // diferença de ângulo normalizada para [-PI, PI] (menor caminho de giro)
    let diff = desired - this.angle;
    diff = Math.atan2(Math.sin(diff), Math.cos(diff));

    // limita o giro por frame; use Infinity em turnRate para seguir sem curva
    const maxTurn = this.turnRate * dt;
    this.angle += Math.max(-maxTurn, Math.min(maxTurn, diff));

    // avança na direção atual
    this.x += Math.cos(this.angle) * this.speed * dt;
    this.y += Math.sin(this.angle) * this.speed * dt;

    // verifica acerto
    const dist = Math.hypot(this.target.X - this.x, this.target.Y - this.y);
    if (dist <= this.hitRadius) {
      	this.active = false;
      
		this.queueDespawn = true
		this.target.Defeat()
    }else
	{
		this.queueDespawn = this.target.queueDespawn
	}
  }

  draw() {
    this.context.save();
    this.context.translate(this.x, this.y);
    this.context.rotate(this.angle);
    this.context.fillStyle = "red";
    this.context.beginPath();
    this.context.moveTo(8, 0);
    this.context.lineTo(-6, -4);
    this.context.lineTo(-6, 4);
    this.context.closePath();
    this.context.fill();
    this.context.restore();
  }
}