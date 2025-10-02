import { Column, Entity, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Course } from '../../courses/entities/course.entity';

@Entity('teachers')
export class Teacher {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column({ type: 'varchar', length: 100 })
  name: string;

  @Column({ type: 'varchar', length: 100 })
  phone: string;

  @OneToMany(() => Course, (course) => course.teacher)
  courses: Course[];
}
