import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Enrollment } from './entities/enrollment.entity';
import { CreateEnrollmentDto } from './dto/create-enrollment.dto';
import { UpdateEnrollmentDto } from './dto/update-enrollment.dto';

@Injectable()
export class EnrollmentsService {
  constructor(
    @InjectRepository(Enrollment)
    private enrollmentRepository: Repository<Enrollment>,
  ) {}

  async create(createEnrollmentDto: CreateEnrollmentDto): Promise<Enrollment> {
    // 중복 등록 확인
    const existingEnrollment = await this.enrollmentRepository.findOne({
      where: {
        studentId: createEnrollmentDto.studentId,
        courseId: createEnrollmentDto.courseId,
      },
    });

    if (existingEnrollment) {
      throw new ConflictException('Student is already enrolled in this course');
    }

    const enrollment = this.enrollmentRepository.create(createEnrollmentDto);
    return await this.enrollmentRepository.save(enrollment);
  }

  async findAll(): Promise<Enrollment[]> {
    return await this.enrollmentRepository.find({
      relations: ['student', 'course'],
    });
  }

  async findOne(id: number): Promise<Enrollment> {
    const enrollment = await this.enrollmentRepository.findOne({
      where: { id },
      relations: ['student', 'course'],
    });

    if (!enrollment) {
      throw new NotFoundException(`Enrollment with ID ${id} not found`);
    }

    return enrollment;
  }

  async update(
    id: number,
    updateEnrollmentDto: UpdateEnrollmentDto,
  ): Promise<Enrollment> {
    const enrollment = await this.findOne(id);

    // 중복 등록 확인 (업데이트 시)
    if (updateEnrollmentDto.studentId && updateEnrollmentDto.courseId) {
      const existingEnrollment = await this.enrollmentRepository.findOne({
        where: {
          studentId: updateEnrollmentDto.studentId,
          courseId: updateEnrollmentDto.courseId,
        },
      });

      if (existingEnrollment && existingEnrollment.id !== id) {
        throw new ConflictException(
          'Student is already enrolled in this course',
        );
      }
    }

    Object.assign(enrollment, updateEnrollmentDto);
    return await this.enrollmentRepository.save(enrollment);
  }

  async remove(id: number): Promise<void> {
    const enrollment = await this.findOne(id);
    await this.enrollmentRepository.remove(enrollment);
  }

  async findByStudentId(studentId: number): Promise<Enrollment[]> {
    return await this.enrollmentRepository.find({
      where: { studentId },
      relations: ['student', 'course'],
    });
  }

  async findByCourseId(courseId: number): Promise<Enrollment[]> {
    return await this.enrollmentRepository.find({
      where: { courseId },
      relations: ['student', 'course'],
    });
  }
}
