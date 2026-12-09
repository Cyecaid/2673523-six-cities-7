import {Expose, Transform, Type} from 'class-transformer';
import {City, HousingType} from '../../../types/index.js';
import {LocationRdo} from './location.rdo.js';

export class OfferPreviewRdo {
  @Expose()
  public id!: string;

  @Expose()
  public title!: string;

  @Expose()
  public postDate!: Date;

  @Expose()
  public city!: City;

  @Expose()
  @Type(() => LocationRdo)
  public location!: LocationRdo;

  @Expose()
  public previewImage!: string;

  @Expose()
  public isPremium!: boolean;

  @Expose()
  @Transform(({value}) => value ?? false)
  public isFavorite!: boolean;

  @Expose()
  public rating!: number;

  @Expose()
  public type!: HousingType;

  @Expose()
  public price!: number;

  @Expose()
  public commentsCount!: number;
}
