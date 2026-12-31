import { Vet, Worker, type SkinTone } from '@/components/scene'
import { team, type TeamRole } from '@/data/farm'
import styles from './FarmTeam.module.css'

const skins: SkinTone[] = [1, 3, 2]

function Figure({ figure, index }: { figure: TeamRole['figures'][number]; index: number }) {
  const shared = {
    className: styles.figure,
    skin: skins[index % skins.length],
    flip: index === 1,
    delay: -index * 0.7,
  }
  switch (figure) {
    case 'pitchfork':
      return <Worker {...shared} carry="pitchfork" />
    case 'can':
      return <Worker {...shared} carry="can" />
    case 'vet':
      return <Vet {...shared} skin={3} flip={false} />
    default:
      return <Worker {...shared} />
  }
}

/** The people who run the farm, each team standing together like a group photo. */
export function FarmTeam() {
  return (
    <ul className={styles.team}>
      {team.map((member) => (
        <li key={member.id} className={styles.member}>
          <div className={styles.stand}>
            {member.figures.map((figure, index) => (
              <Figure key={`${figure}-${index}`} figure={figure} index={index} />
            ))}
          </div>
          <h3 className={styles.role}>{member.role}</h3>
          <p className={styles.people}>{member.people}</p>
          <p className={styles.text}>{member.text}</p>
        </li>
      ))}
    </ul>
  )
}
